import { type Response } from "express";
import mongoose from "mongoose";
import type { AuthRequest } from "../types/auth.types.js";
import { Profile } from './../models/Profile.js';
import { User, UserRole } from "../models/User.js";
import { Connection } from "../models/Connection.js";
import type { PopulatedUser } from "../types/connection.types.js";
import { Notification } from "../models/Notification.js";
import { createNotification } from "../services/notification.service.js";
import { recommendNetworkingPeople } from "../services/ntework/networking-recommendation.service.js";




export const sendConnectionRequest = async (req: AuthRequest, res: Response) => {

  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorised",
      });
      return;
    };

    // const { userId: targetUserId } = req.params;

    const targetUserId = Array.isArray(req.params.userId)
      ? req.params.userId[0]
      : req.params.userId;

    // validate userId
    if (!targetUserId || !mongoose.Types.ObjectId.isValid(targetUserId)) {
      res.status(400).json({
        success: false,
        message: "Invalid user id"
      });
      return;
    };

    // prevent self connection
    if (req.userId === targetUserId) {
      res.status(400).json({
        success: false,
        message: "You cannot connect to yourself"
      });
      return;
    };

    // check if target user exists
    const targetUser = await User.findById(targetUserId);

    if (!targetUser) {
      res.status(404).json({
        success: false,
        message: "User not found"
      });
      return;
    };

    // check existing connection
    const existingConnection = await Connection.findOne({
      $or: [
        {
          senderId: req.userId,
          receiverId: targetUserId
        },
        {
          senderId: targetUserId,
          receiverId: req.userId
        },
      ]
    });

    if (existingConnection?.status === 'accepted') {
      res.status(409).json({
        success: false,
        message: "You are already connected"
      });
      return;
    };

    if (existingConnection?.status === 'pending' &&
      existingConnection?.senderId.toString() === req.userId) {
      res.status(409).json({
        success: false,
        message: "Connection request already sent"
      });
      return;
    };

    // if user send request and the other user sent request to this same user, then auto-accept
    if (existingConnection?.status === "pending" &&
      existingConnection?.senderId.toString() === targetUserId) {
      existingConnection.acceptedAt = new Date();
      existingConnection.status = 'accepted';

      await existingConnection.save();

      await createNotification({
        recipientId: existingConnection.senderId,
        actorId: req.userId,
        type: "connection_accepted",
        connectionId: existingConnection._id,
        // read: false
      });

      res.status(200).json({
        success: true,
        message: "Connection accepted"
      });
      return;
    };

    if (existingConnection?.status === 'rejected') {
      existingConnection.senderId = new mongoose.Types.ObjectId(req.userId);
      existingConnection.receiverId = new mongoose.Types.ObjectId(targetUserId);
      existingConnection.status = 'pending';

      existingConnection.acceptedAt = undefined;

      await existingConnection.save();

      // Create notification for the receiver
      await createNotification({
        recipientId: targetUserId,
        actorId: req.userId,
        type: "connection_request",
        connectionId: existingConnection._id,
        // read: false
      });

      res.status(200).json({
        success: true,
        message: "Connection request sent"
      });
      return;
    };

    if (existingConnection?.status === 'removed') {
      existingConnection.senderId = new mongoose.Types.ObjectId(req.userId);
      existingConnection.receiverId = new mongoose.Types.ObjectId(targetUserId);

      existingConnection.status = 'pending';
      existingConnection.acceptedAt = undefined;

      await existingConnection.save();

      // Create notification for the receiver
      await createNotification({
        recipientId: targetUserId,
        actorId: req.userId,
        type: "connection_request",
        connectionId: existingConnection._id,
        // read: false
      });

      res.status(200).json({
        success: true,
        message: "Connection request sent"
      });
      return;
    };

    const connection = await Connection.create({
      senderId: req.userId,
      receiverId: targetUserId,
      status: 'pending'
    });

    // Create notification for the receiver
    await createNotification({
      recipientId: targetUserId,
      actorId: req.userId,
      type: "connection_request",
      connectionId: connection._id,
      // read: false
    });

    res.status(201).json({
      success: true,
      message: "Connection request sent",
      data: connection
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  };
};

export const getPendingConnections = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
      return;
    };

    const incomingRequests = await Connection.find({
      receiverId: req.userId,
      status: "pending"
    })
      .populate<{ senderId: PopulatedUser }>(
        "senderId",
        "firstName lastName"
      )
      .sort({ createdAt: -1 });

    const outgoingRequests = await Connection.find({
      senderId: req.userId,
      status: "pending"
    })
      .populate<{ receiverId: PopulatedUser }>(
        "receiverId",
        "firstName lastName"
      )
      .sort({ createdAt: -1 });

    // Collect the IDs of all users involved in pending requests
    const userIds = [
      ...incomingRequests.map((connection) => connection.senderId._id),
      ...outgoingRequests.map((connection) => connection.receiverId._id)
    ];

    // Fetch all profiles in one query
    const profiles = await Profile.find({
      userId: { $in: userIds }
    }).select("userId headline profilePicture");


    // Create a lookup map for fast profile access
    const profileMap = new Map(
      profiles.map((profile) => [
        profile.userId.toString(),
        profile]
      ));

    // Format incoming requests
    const incoming = incomingRequests.map((connection) => {
      const userId = connection.senderId._id.toString();
      const profile = profileMap.get(userId);

      return {
        connectionId: connection._id,
        user: {
          _id: connection.senderId._id,
          firstName: connection.senderId.firstName,
          lastName: connection.senderId.lastName,
          headline: profile?.headline ?? null,
          profilePicture: profile?.profilePicture ?? null
        },
        createdAt: connection.createdAt
      }
    });

    const outgoing = outgoingRequests.map((connection) => {
      const userId = connection.receiverId._id.toString();
      const profile = profileMap.get(userId);

      return {
        connectionId: connection._id,
        user: {
          _id: connection.receiverId._id,
          firstName: connection.receiverId.firstName,
          lastName: connection.receiverId.lastName,
          headline: profile?.headline ?? null,
          profilePicture: profile?.profilePicture ?? null
        },
        createdAt: connection.createdAt
      }
    })

    res.status(200).json({
      success: true,
      data: {
        incoming,
        outgoing
      }
    })
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    })
  }
};

export const acceptConnectionRequest = async (req: AuthRequest, res: Response) => {
  try {
    // const { connectionId } = req.params;

    const connectionId = Array.isArray(req.params.connectionId)
      ? req.params.connectionId[0]
      : req.params.connectionId;

    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
      return;
    }

    // validate the connectionId with - !mongoose.Types.ObjectId.isValid(connectionId)
    if (!connectionId || !mongoose.Types.ObjectId.isValid(connectionId)) {
      res.status(400).json({
        success: false,
        message: "Invalid connection id"
      });
      return;
    }

    const connection = await Connection.findById(connectionId);

    if (!connection) {
      res.status(404).json({
        success: false,
        message: "Connection not found!"
      });
      return;
    }

    if (connection.receiverId.toString() !== req.userId) {
      res.status(403).json({
        success: false,
        message: "You are not allowed to accept this request"
      });
      return;
    }

    if (connection.status !== "pending") {
      res.status(409).json({
        success: false,
        message: "Only pending requests can be accepted"
      });
      return;
    }

    connection.status = "accepted";
    connection.acceptedAt = new Date();

    await connection.save();

    await createNotification({
      recipientId: connection.senderId,
      actorId: req.userId,
      type: "connection_accepted",
      connectionId: connection._id,
      // read: false
    });

    res.status(200).json({
      success: true,
      message: "Connection accepted successfully"
    })

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error!"
    })
  }
};

export const rejectConnectionRequest = async (req: AuthRequest, res: Response) => {
  try {

    const connectionId = Array.isArray(req.params.connectionId)
      ? req.params.connectionId[0]
      : req.params.connectionId;

    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
      return;
    };

    if (!connectionId || !mongoose.Types.ObjectId.isValid(connectionId)) {
      res.status(400).json({
        success: false,
        message: "Invalid connection id"
      });
      return;
    };

    const connection = await Connection.findById(connectionId);

    if (!connection) {
      res.status(404).json({
        success: false,
        message: "Connection not found"
      });
      return;
    };

    // Authorization check
    if (connection?.receiverId.toString() !== req.userId) {
      res.status(403).json({
        success: false,
        message: "You are not allowed to reject this request"
      });
      return;
    }

    if (connection.status !== "pending") {
      res.status(409).json({
        success: false,
        message: "Only pending requests can be rejected"
      });
      return;
    };

    connection.status = "rejected";

    await connection.save();

    await Notification.deleteOne({
      connectionId: connection._id,
      recipientId: req.userId,
      type: "connection_request"
    });

    res.status(200).json({
      success: true,
      message: "Connection rejected successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const cancelConnectionRequest = async (req: AuthRequest, res: Response) => {
  try {
    const connectionId = Array.isArray(req.params.connectionId)
      ? req.params.connectionId[0]
      : req.params.connectionId;

    // Check if the user is authenticated
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
      return;
    };

    if (!connectionId || !mongoose.Types.ObjectId.isValid(connectionId)) {
      res.status(400).json({
        success: false,
        message: "Invalid connection id"
      });
      return;
    };

    // Find the connection
    const connection = await Connection.findById(connectionId);

    if (!connection) {
      res.status(404).json({
        success: false,
        message: "Connection not found"
      });
      return;
    };

    // Only the sender can cancel their own request
    if (connection.senderId.toString() !== req.userId) {
      res.status(403).json({
        success: false,
        message: "You are not allowed to cancel this request"
      });
      return;
    };

    // Only pending requests can be cancelled
    if (connection.status !== "pending") {
      res.status(409).json({
        success: false,
        message: "Only pending requests can be cancelled"
      });
      return;
    };

    // Preserve the connection record but mark it as removed
    connection.status = "removed";

    await connection.save();

    await Notification.deleteOne({
      connectionId: connection._id,
      recipientId: connection.receiverId,
      type: "connection_request"
    })

    res.status(200).json({
      success: true,
      message: "Connection request cancelled successfully"
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    })
  }
};

export const getConnections = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
      return;
    };

    const connections = await Connection.find({
      $or: [
        {
          senderId: req.userId,
          status: "accepted"
        },
        {
          receiverId: req.userId,
          status: "accepted"
        }
      ]
    }).populate<{ senderId: PopulatedUser | null }>("senderId", "firstName lastName")
      .populate<{ receiverId: PopulatedUser | null }>("receiverId", "firstName lastName")
      .sort({ acceptedAt: -1 });

    type PopulatedConnection = (typeof connections)[number] & {
      senderId: PopulatedUser;
      receiverId: PopulatedUser;
    };

    const validConnections = connections.filter(
      (connection): connection is PopulatedConnection =>
        connection.senderId !== null &&
        connection.receiverId !== null
    );

    const connectedUsers = validConnections.map((connection) =>
      connection.senderId._id.toString() === req.userId
        ? connection.receiverId
        : connection.senderId
    );

    const userIds = connectedUsers.map(user => user._id.toString());

    // Fetch all profiles in one query
    const profiles = await Profile.find({
      userId: { $in: userIds }
    }).select("userId headline profilePicture");

    // Create a lookup map for fast profile access
    const profileMap = new Map(
      profiles.map((profile) => [
        profile.userId.toString(),
        profile]
      ));

    const formattedConnections = validConnections.map((connection) => {
      const connectedUser =
        connection.senderId._id.toString() === req.userId
          ? connection.receiverId
          : connection.senderId;

      const userId = connectedUser._id.toString();
      const profile = profileMap.get(userId);

      return {
        connectionId: connection._id,
        user: {
          _id: connectedUser._id,
          firstName: connectedUser.firstName,
          lastName: connectedUser.lastName,
          headline: profile?.headline ?? null,
          profilePicture: profile?.profilePicture ?? null,
        },
        connectedAt: connection.acceptedAt
      }
    });

    res.status(200).json({
      success: true,
      data: formattedConnections
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    })
  }
};

export const discoverPeople = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim()
        : "";

    const role =
      typeof req.query.role === "string"
        ? req.query.role
        : "";

    const location =
      typeof req.query.location === "string"
        ? req.query.location.trim()
        : "";

    const page = Math.max(
      1,
      Number.parseInt(String(req.query.page ?? "1"), 10) || 1
    );

    const limit = Math.min(
      50,
      Math.max(
        1,
        Number.parseInt(String(req.query.limit ?? "10"), 10) || 10
      )
    );

    const allowedRoles = [
      UserRole.STUDENT,
      UserRole.GRADUATE,
      UserRole.MENTOR,
    ];

    if (role && !allowedRoles.includes(role as UserRole)) {
      res.status(400).json({
        success: false,
        message: "Invalid role filter",
      });
      return;
    }

    const escapeRegex = (value: string) =>
      value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const searchRegex = search
      ? new RegExp(escapeRegex(search), "i")
      : null;

    const locationRegex = location
      ? new RegExp(escapeRegex(location), "i")
      : null;

    const userFilter: Record<string, unknown> = {
      _id: { $ne: req.userId },
      isVerified: true,
      role: role ? role : { $in: allowedRoles },
    };

    const profileFilter: Record<string, unknown> = {
      isPublic: true,
      ...(locationRegex && { location: locationRegex }),
    };

    if (searchRegex) {
      const [matchingUsers, matchingProfiles] = await Promise.all([
        User.distinct("_id", {
          ...userFilter,
          $or: [
            { firstName: searchRegex },
            { lastName: searchRegex },
          ],
        }),

        Profile.distinct("userId", {
          ...profileFilter,
          $or: [
            { headline: searchRegex },
            { skills: searchRegex },
          ],
        }),
      ]);

      const matchingIds = [
        ...new Set([
          ...matchingUsers.map(String),
          ...matchingProfiles.map(String),
        ]),
      ];

      userFilter._id = {
        $ne: req.userId,
        $in: matchingIds,
      };
    }

    // const [auditedUsers, auditedProfiles] = await Promise.all([
    //   User.find({
    //     _id: { $ne: req.userId },
    //     isVerified: true,
    //     role: { $in: allowedRoles },
    //   }).select("_id firstName lastName role"),

    //   Profile.find({
    //     isPublic: true,
    //   }).select("userId isPublic"),
    // ]);

    // const eligibleUserIds = new Set(
    //   auditedUsers.map((user) => user._id.toString())
    // );

    // const publicProfileUserIds = new Set(
    //   auditedProfiles.map((profile) => profile.userId.toString())
    // );

    // console.log("DISCOVERY USER AUDIT:", {
    //   currentUserId: req.userId,

    //   eligibleUsers: auditedUsers.map((user) => ({
    //     id: user._id.toString(),
    //     name: `${user.firstName} ${user.lastName}`,
    //     role: user.role,
    //     hasPublicProfile: publicProfileUserIds.has(
    //       user._id.toString()
    //     ),
    //   })),

    //   publicProfiles: auditedProfiles.map((profile) => ({
    //     userId: profile.userId.toString(),
    //     isEligibleUser: eligibleUserIds.has(
    //       profile.userId.toString()
    //     ),
    //   })),
    // });

    const eligibleUsers = await User.distinct("_id", userFilter);

    const finalProfileFilter = {
      ...profileFilter,
      userId: { $in: eligibleUsers },
    };

    const [total, profiles] = await Promise.all([
      Profile.countDocuments(finalProfileFilter),

      Profile.find(finalProfileFilter)
        .select(
          "userId headline bio skills interests location profilePicture careerGoals experience"
        )
        .populate("userId", "firstName lastName role")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
    ]);

    const discoveredUserIds = profiles.map((profile) => {
      const user = profile.userId as unknown as {
        _id: mongoose.Types.ObjectId;
      };

      return user._id;
    });

    const existingConnections = await Connection.find({
      $or: [
        {
          senderId: req.userId,
          receiverId: { $in: discoveredUserIds },
        },
        {
          receiverId: req.userId,
          senderId: { $in: discoveredUserIds },
        },
      ],
    }).select("senderId receiverId status");

    const connectionMap = new Map(
      existingConnections.map((connection) => {
        const otherUserId =
          connection.senderId.toString() === req.userId
            ? connection.receiverId.toString()
            : connection.senderId.toString();

        let status = "none";

        if (connection.status === "accepted") {
          status = "connected";
        } else if (connection.status === "pending") {
          status =
            connection.senderId.toString() === req.userId
              ? "outgoing_pending"
              : "incoming_pending";
        }

        return [
          otherUserId,
          {
            status,
            connectionId: connection._id.toString(),
          },
        ];
      })
    );

    const data = profiles.map(profile => {
      const user = profile.userId as unknown as {
        _id: mongoose.Types.ObjectId;
        firstName: string;
        lastName: string;
        role: UserRole;
      };

      const connection = connectionMap.get(user._id.toString());

      return {
        userId: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        headline: profile.headline ?? null,
        location: profile.location ?? null,
        profilePicture: profile.profilePicture ?? null,
        skills: profile.skills,
        interests: profile.interests,
        connectionStatus: connection?.status ?? "none",
        connectionId: connection?.connectionId ?? null,
      };
    });

    res.status(200).json({
      success: true,
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Discover people error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to discover people",
    });
  }
}


export const getNetworkingRecommendations = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const limit = Math.min(
      50,
      Math.max(
        1,
        Number.parseInt(String(req.query.limit ?? "12"), 10) || 12,
      ),
    );

    // Retrieve the current user's profile.
    const currentProfile = await Profile.findOne({
      userId: req.userId,
    });

    if (!currentProfile) {
      res.status(200).json({
        success: true,
        data: [],
        total: 0,
        message:
          "Complete your profile to receive networking recommendations",
      });
      return;
    }

    const allowedRoles = [
      UserRole.STUDENT,
      UserRole.GRADUATE,
      UserRole.MENTOR,
      UserRole.RECRUITER,
    ];

    // Find verified users, excluding the current user.
    const eligibleUsers = await User.find({
      _id: { $ne: req.userId },
      isVerified: true,
      role: { $in: allowedRoles },
    }).select("_id firstName lastName role");

    const eligibleUserIds = eligibleUsers.map(
      (user) => user._id,
    );

    // Only retrieve public profiles belonging to eligible users.
    const candidateProfiles = await Profile.find({
      userId: { $in: eligibleUserIds },
      isPublic: true,
    }).select(
      "userId headline bio skills interests location profilePicture careerGoals experience education",
    );

    const userMap = new Map(
      eligibleUsers.map((user) => [
        user._id.toString(),
        user,
      ]),
    );

    const profileMap = new Map(
      candidateProfiles.map((profile) => [
        profile.userId.toString(),
        profile,
      ]),
    );

    // Rank all eligible candidates before applying the limit.
    const rankedCandidates = recommendNetworkingPeople(
      currentProfile,
      candidateProfiles.flatMap((profile) => {
        const userId = profile.userId.toString();
        const user = userMap.get(userId);

        if (!user) return [];

        return [{
          userId,
          role: user.role,
          profile,
        }];
      }),
    );

    // Retrieve existing connection records for all ranked candidates.
    const rankedUserIds = rankedCandidates.map(
      (candidate) => candidate.userId,
    );

    const existingConnections = await Connection.find({
      $or: [
        {
          senderId: req.userId,
          receiverId: { $in: rankedUserIds },
        },
        {
          receiverId: req.userId,
          senderId: { $in: rankedUserIds },
        },
      ],
    }).select("senderId receiverId status");

    // Build a connection status lookup map.
    const connectionMap = new Map(
      existingConnections.map((connection) => {
        const otherUserId =
          connection.senderId.toString() === req.userId
            ? connection.receiverId.toString()
            : connection.senderId.toString();

        let status = "none";

        if (connection.status === "accepted") {
          status = "connected";
        } else if (connection.status === "pending") {
          status =
            connection.senderId.toString() === req.userId
              ? "outgoing_pending"
              : "incoming_pending";
        }

        return [otherUserId, status];
      }),
    );

    // Exclude accepted connections but retain pending requests.
    const availableRecommendations = rankedCandidates.filter(
      (candidate) =>
        candidate.score >= 40 &&
        connectionMap.get(candidate.userId) !== "connected",
    );

    // Apply the limit after ranking and filtering.
    const topRecommendations = availableRecommendations.slice(
      0,
      limit,
    );

    // Format the recommendation response.
    const data = topRecommendations.flatMap((recommendation) => {
      const user = userMap.get(recommendation.userId);
      const profile = profileMap.get(recommendation.userId);

      if (!user || !profile) return [];

      return [{
        userId: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        headline: profile.headline ?? null,
        location: profile.location ?? null,
        profilePicture: profile.profilePicture ?? null,
        skills: profile.skills ?? [],
        interests: profile.interests ?? [],
        connectionStatus:
          connectionMap.get(recommendation.userId) ?? "none",
        matchScore: recommendation.score,
        matchReasons: recommendation.matchReasons,
      }];
    });

    res.status(200).json({
      success: true,
      data,
      total: availableRecommendations.length,
    });
  } catch (error) {
    console.error("Networking recommendations error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to generate networking recommendations",
    });
  }
};


/*
POST   /conversations
GET    /conversations
GET    /conversations/:conversationId/messages
POST   /conversations/:conversationId/messages
PATCH  /messages/:messageId/read
*/