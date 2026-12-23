"use client";
import React, { useState } from 'react';
import PeopleDiscovery from "./PeopleDiscovery";
import MyConnections from './MyConnections';



type NetworkTab =
  | "discover"
  | "connections"
  | "requests"
  | "mentors";

const tabs: { label: string; value: NetworkTab }[] = [
  { label: "Discover", value: "discover" },
  { label: "My connections", value: "connections" },
  { label: "Requests", value: "requests" },
  { label: "Mentors", value: "mentors" },
];

const NetworkPage = () => {
  const [activeTab, setActiveTab] =
    useState<NetworkTab>("discover");

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">
          My Network
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Build meaningful professional relationships,
          connect with peers and discover mentors.
        </p>
      </div>

      <div className="border-b">
        <nav
          aria-label="Network sections"
          className="flex gap-6 overflow-x-auto"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.value;

            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-medium transition-colors ${isActive
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div>
        {activeTab === "discover" && <PeopleDiscovery />}

        {activeTab === "connections" && <MyConnections />
          // <div className="rounded-lg border p-8 text-center">
          //   <h2 className="font-semibold">My connections</h2>
          //   <p className="mt-2 text-sm text-muted-foreground">
          //     We'll connect your existing connections data here.
          //   </p>
          // </div>
        }

        {activeTab === "requests" && (
          <div className="rounded-lg border p-8 text-center">
            <h2 className="font-semibold">Connection requests</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Incoming and outgoing requests will appear here.
            </p>
          </div>
        )}

        {activeTab === "mentors" && (
          <div className="rounded-lg border p-8 text-center">
            <h2 className="font-semibold">Recommended mentors</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Career-aligned mentor recommendations will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default NetworkPage;
