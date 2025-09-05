export const USERS = [
  {
    "id": "U-c1",
    "username": "customer1",
    "name": "Customer One",
    "email": "customer1@example.com",
    "role": "CUSTOMER"
  },
  {
    "id": "U-c2",
    "username": "customer2",
    "name": "Customer Two",
    "email": "customer2@example.com",
    "role": "CUSTOMER"
  },
  {
    "id": "U-c3",
    "username": "customer3",
    "name": "Customer Three",
    "email": "customer3@example.com",
    "role": "CUSTOMER"
  },
  {
    "id": "U-a1",
    "username": "agent1",
    "name": "Agent One",
    "email": "agent1@example.com",
    "role": "AGENT"
  },
  {
    "id": "U-a2",
    "username": "agent2",
    "name": "Agent Two",
    "email": "agent2@example.com",
    "role": "AGENT"
  },
  {
    "id": "U-a3",
    "username": "agent3",
    "name": "Agent Three",
    "email": "agent3@example.com",
    "role": "AGENT"
  },
  {
    "id": "U-ad1",
    "username": "admin1",
    "name": "Admin One",
    "email": "admin1@example.com",
    "role": "ADMIN"
  },
  {
    "id": "U-ad2",
    "username": "admin2",
    "name": "Admin Two",
    "email": "admin2@example.com",
    "role": "ADMIN"
  }
];
export const TICKETS = [
  {
    "id": "T-100",
    "subject": "Cannot login to workspace",
    "description": "I see 401 when trying to login",
    "status": "OPEN",
    "priority": "HIGH",
    "assigneeId": "U-a1",
    "creatorId": "U-c1",
    "tags": [
      "auth"
    ],
    "createdAt": "2025-09-05T00:00:00.000Z",
    "updatedAt": "2025-09-05T00:00:00.000Z"
  },
  {
    "id": "T-101",
    "subject": "Billing page error",
    "description": "Payment fails with 502",
    "status": "IN_PROGRESS",
    "priority": "MEDIUM",
    "assigneeId": "U-a2",
    "creatorId": "U-c2",
    "tags": [
      "billing"
    ],
    "createdAt": "2025-09-05T00:00:00.000Z",
    "updatedAt": "2025-09-05T00:00:00.000Z"
  },
  {
    "id": "T-102",
    "subject": "Feature request: export CSV",
    "description": "Would like export option",
    "status": "OPEN",
    "priority": "LOW",
    "assigneeId": null,
    "creatorId": "U-c3",
    "tags": [
      "feature"
    ],
    "createdAt": "2025-09-05T00:00:00.000Z",
    "updatedAt": "2025-09-05T00:00:00.000Z"
  },
  {
    "id": "T-103",
    "subject": "App crashes on iOS",
    "description": "Crash when tapping save",
    "status": "PENDING",
    "priority": "HIGH",
    "assigneeId": "U-a1",
    "creatorId": "U-c1",
    "tags": [
      "mobile"
    ],
    "createdAt": "2025-09-05T00:00:00.000Z",
    "updatedAt": "2025-09-05T00:00:00.000Z"
  },
  {
    "id": "T-104",
    "subject": "Typo on homepage",
    "description": "Small typo on marketing page",
    "status": "RESOLVED",
    "priority": "LOW",
    "assigneeId": "U-a3",
    "creatorId": "U-c2",
    "tags": [
      "ui"
    ],
    "createdAt": "2025-09-05T00:00:00.000Z",
    "updatedAt": "2025-09-05T00:00:00.000Z"
  }
];
