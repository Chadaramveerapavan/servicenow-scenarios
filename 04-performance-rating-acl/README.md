# Private Performance Ratings using ACLs

Employees see only their own rating, managers rate only their own team, and HR has full access.

## Problem
Performance ratings are sensitive. Without security rules, users could read or change other people's ratings.

## Solution
Record-level and field-level Access Control Lists (ACLs) on a custom table, so the rules are enforced on the server.

**Demo video:** [Watch the demo](https://github.com/Chadaramveerapavan/servicenow-scenarios/edit/main/04-performance-rating-acl/private_performance_rating_using_ACLs.mp4)

## Access matrix
| User | Records visible | Can change |
|---|---|---|
| Employee | Own record | Nothing |
| Manager | Own team's records | Rating and Comments |
| HR | All records, including HR Notes | All fields, and can create or delete records |
| User with no access | None | Nothing |

## What I built
- **Table:** Performance Rating (`u_performance_rating`): Employee, Manager, Review Period, Rating, Comments, HR Notes
- **Roles:** `u_rating_manager`, `u_hr_rating`
- **Script Include and Client Script:** fill in the Manager based on the selected Employee
- **UI Macro and UI Formatter:** star rating on the form

## ACLs
| ACL | Operation | Who is allowed |
|---|---|---|
| `u_performance_rating` | read | The employee, the record's manager, or HR (script) |
| `u_performance_rating` | write | HR, or the record's manager with the manager role (script) |
| `u_performance_rating` | create | HR |
| `u_performance_rating` | delete | HR |
| `u_performance_rating.u_hr_notes` | read | HR |
| `u_performance_rating.u_rating` | write | HR, or the record's manager with the manager role (script) |
| `u_performance_rating.u_comments` | write | HR and manager roles |
| `u_performance_rating.*` | write | HR (all other fields) |

### Read ACL script
```javascript
answer = false;

if (current.u_employee == gs.getUserID()) {
    answer = true;
} else if (current.u_manager == gs.getUserID()) {
    answer = true;
} else if (gs.hasRole('u_hr_rating')) {
    answer = true;
}
```

### Write ACL script
```javascript
answer = false;

if (gs.hasRole('u_hr_rating')) {
    answer = true;
} else if (current.u_manager == gs.getUserID() && gs.hasRole('u_rating_manager')) {
    answer = true;
}
```

## Screenshots

### Admin: all records
![All records](screenshots/01-admin-all-records.png)

### ACL list
![ACL list](screenshots/02-acl-list.png)

### Manager: sees only own team
![Manager list](screenshots/03-manager-own-team.png)

### Manager: HR Notes hidden
![Manager form](screenshots/04-manager-form-no-hr-notes.png)

### Employee: read-only
![Employee form](screenshots/05-employee-read-only.png)

### HR: full access
![HR form](screenshots/06-hr-full-access.png)

### No access: no records
![No records](screenshots/07-no-access-no-records.png)

### No access: direct link blocked
![Blocked](screenshots/08-direct-link-blocked.png)

### Read ACL script
![Read ACL](screenshots/09-read-acl-script.png)

### Write ACL script
![Write ACL](screenshots/10-write-acl-script.png)

## How I tested
I impersonated an employee, two managers, an HR user and a user with no role, and checked what each could see and change.

## What I learned
- A user needs to pass both the record ACL and the field ACL to edit a field.
- A field with its own ACL uses that rule. Other fields fall back to `table.*`.
- ACLs secure data on the server. Screen controls such as the star rating do not.
