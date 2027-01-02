# Laptop Request Automation using Flow Designer

## Problem
Laptop requests are often handled by email or phone. Approvals get delayed, and no one can track the status.

## Solution
A Service Catalog item with a Flow Designer flow that handles approval, task creation, and closure automatically.

## How It Works
1. An employee submits the **Request a Laptop** catalog item.
2. If the user has no manager, the flow adds a comment and stops.
3. Otherwise, the request goes to the manager for approval.
4. If rejected, the requested item is updated and no task is created.
5. If approved, a catalog task is created for the **Hardware** group.
6. The flow waits until the task is closed.
7. The requested item is updated based on how the task was closed.

## Conditions
- Old asset tag is required only when the request type is **Replacement**.
- A catalog task is created only after manager approval.

## ServiceNow features used
- Service Catalog item and variables
- Catalog UI Policy
- Flow Designer (If/Else, Ask For Approval, Create Catalog Task, Update Record)

## Demo video
[Watch the demo](https://chadaramveerapavan.github.io/servicenow-scenarios/03-laptop-request-flow/videos/laptop-request-automation-using-flow-designer.mp4)

## Screenshots

### 1. Flow design
The complete flow in Flow Designer, showing the manager check, approval, catalog task, and record updates.

![Flow design](screenshots/01-flow-design.png)

### 2. Catalog form
The form where an employee chooses the laptop details and gives a business reason.

![Catalog form](screenshots/02-catalog-form.png)

### 3. Catalog task
The task created for the Hardware group after the manager approves the request.

![Catalog task](screenshots/03-catalog-task.png)

### 4. Request completed
The requested item after the Hardware team closes the task as Closed Complete.

![Request completed](screenshots/04-request-completed.png)

### 5. Request rejected
The requested item after the manager rejects it. No catalog task is created.

![Request rejected](screenshots/05-request-rejected.png)
