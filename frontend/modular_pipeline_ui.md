# Modular Pipeline UI Guide

**Audience:** Product Owners, Designers, Developers
**Purpose:** Enable non-technical Admins and Customers to manage, configure, and use modular voice agents easily.

---

## Table of Contents

1. [User Types & Permissions](#user-types--permissions)
2. [Authentication & User Management](#authentication--user-management)
3. [Environment Switching](#environment-switching)
4. [Admin Dashboard](#admin-dashboard)
5. [Customer Dashboard](#customer-dashboard)
6. [Profile & Settings](#profile--settings)
7. [Prompts Management (Langfuse)](#prompts-management-langfuse)
8. [Blogs Page](#blogs-page)
9. [UX Best Practices](#ux-best-practices)
10. [Advanced UX Features & Enhancements](#advanced-ux-features--enhancements)
11. [Gamification Ideas](#gamification-ideas)
12. [Future Enhancements](#future-enhancements)

---

## 1. User Types & Permissions

### **Admin**

- Can create, configure, and assign agents.
- Can register new customers (organizations), set their credentials, and manage their access.
- Can switch between "production" and "development" environments.
- Has access to all prompts and agent configurations.

### **Customer (Organization)**

- Can log in and view/use only the agents assigned to their organization.
- Can view and edit their profile and settings.
- Cannot create or modify agents.

---

## 2. Authentication & User Management

- **Login Page:**

  - Fields: Username, Password
  - Role selection is automatic based on credentials.

- **Admin Registration of Customer:**

  - Admin creates a new customer organization.
  - Admin sets up username and password for the customer.
  - Admin assigns one or more agents to the customer.

- **Password Reset:**
  - "Forgot Password" flow for both Admin and Customer.

---

## 3. Environment Switching

- **Admin Dashboard:**
  - Toggle or dropdown to switch between "production" and "development".
  - All agent configurations and prompt selections are environment-specific.
  - Customers always operate in "production" (no environment switch visible).

---

## 4. Admin Dashboard

### **Agent Management**

- **Agent List Page**

  - Table of all agents with columns: Agent Name, Agent ID, Assigned Customers, Status, Environment, Actions (Edit, Delete, Assign).
  - Filter/search by agent name, environment, or assigned customer.

- **Create/Edit Agent Page**

  - Form fields:
    - Agent Name
    - Agent ID (auto-generated or editable)
    - Pipeline Type (Cascaded / Speech-to-Speech)
    - STT Provider (dropdown, e.g., Deepgram, AssemblyAI)
      - Provider-specific params (dynamic fields)
    - LLM Provider (dropdown, e.g., OpenAI, Anthropic)
      - Provider-specific params
    - TTS Provider (dropdown, e.g., ElevenLabs, Cartesia)
      - Provider-specific params
    - STS Provider (if pipeline type is STS)
      - Provider-specific params
    - Transport (dropdown, e.g., Plivo)
    - Prompts (select from Langfuse, see [Prompts Management](#prompts-management-langfuse))
    - Config Version (auto-increment or manual)
    - Status (Active/Inactive)
  - **Validation:** Inline validation for required fields and parameter formats.

- **Assign Agent to Customer**

  - Modal or page to select customers and assign/unassign agents.

- **Customer Management**
  - List of all customers/organizations.
  - Actions: Edit profile, reset password, assign agents.

---

## 5. Customer Dashboard

- **Agent List:**

  - Shows only agents assigned to the logged-in customer.
  - For each agent: Name, Description, Status, Usage Stats, "Start Session" button.

- **Agent Usage:**
  - Simple interface to initiate a call/session with the agent.
  - View recent interactions, transcripts, and analytics (if available).

---

## 6. Profile & Settings

### **Profile Page**

- View and edit profile information (name, email, organization, etc.).
- Change password.

### **Settings Page**

- Notification preferences.
- API key management (if applicable).
- For Admin: Environment default, UI preferences.

---

## 7. Prompts Management (Langfuse)

- **Prompts List Page:**

  - Fetch and display all prompts from Langfuse API.
  - For each prompt: Name, Description, Current Version, Label, Last Updated.

- **Edit Prompt:**

  - Select a prompt to view details.
  - Dropdown to select version and label.
  - Inline editor to update prompt content (if permissions allow).
  - Save changes to Langfuse (with confirmation).

- **Assign Prompt to Agent:**
  - When creating/editing an agent, select a prompt from the list.
  - Option to preview prompt content and version history.

---

## 8. Blogs Page

- **Purpose:** Share updates, best practices, and educational content with users.
- **Features:**
  - List of blog posts (title, summary, date, author)
  - Search and filter by topic
  - Read full blog post in-app
  - (Optional) Allow comments or feedback

---

## 9. UX Best Practices

- Use clear, non-technical language and tooltips.
- Group related settings and actions visually.
- Provide inline help and validation.
- Use confirmation dialogs for destructive actions (delete, reset).
- Ensure accessibility (contrast, keyboard navigation, screen reader support).
- Mobile-friendly responsive design.

---

## 10. Advanced UX Features & Enhancements

### **A. Accessibility & Inclusivity**

- Full keyboard navigation and screen reader support.
- High-contrast mode and font size adjustment.
- Language localization (multi-language support for global clients).
- Tooltips, inline help, and onboarding tours for new users.

### **B. Analytics & Insights**

- **Admin Dashboard:**
  - Visual analytics: agent usage, customer engagement, error rates, and call statistics.
  - Downloadable reports (CSV, PDF).
  - Real-time notifications for system events (e.g., agent errors, config changes).
- **Customer Dashboard:**
  - Personal usage stats, recent activity, and performance trends.

### **C. Notifications & Alerts**

- In-app notifications for important events (e.g., agent assigned, prompt updated, password changed).
- Email/SMS notifications for critical actions (optional).
- Notification center with history and filtering.

### **D. Collaboration & Support**

- Built-in chat support or helpdesk widget for instant assistance.
- FAQ and knowledge base section.
- Feedback form for UI/UX improvement suggestions.

### **E. Customization & Branding**

- Allow customers to upload their logo and set brand colors for their dashboard.
- Admin can set default themes for all clients.

### **F. Security & Privacy**

- Two-factor authentication (2FA) for Admins and Customers.
- Session timeout and auto-logout for inactivity.
- Audit logs for all critical actions (agent config changes, assignments, etc.).

---

## 11. Gamification Ideas

### **A. Achievement Badges**

- Award badges for milestones (e.g., "First Agent Created", "100 Calls Handled", "Prompt Master").
- Display badges on user profiles and dashboards.

### **B. Leaderboards**

- Organization leaderboard: Top customers by agent usage, call volume, or prompt edits.
- Admin leaderboard: Most agents created, most active support responses.

### **C. Progress Bars & Goals**

- Show progress towards goals (e.g., "Complete your profile", "Assign your first agent", "Reach 100% agent uptime").
- Visual progress bars on dashboard.

### **D. Streaks & Rewards**

- Daily/weekly login streaks for customers and admins.
- Reward points for consistent usage, which can be redeemed for perks (e.g., priority support, custom themes).

### **E. Interactive Tutorials & Quests**

- Step-by-step onboarding quests (e.g., "Create your first agent", "Assign a prompt", "Invite a team member").
- Unlock new features or badges as quests are completed.

### **F. Social Sharing**

- Allow users to share achievements or badges on LinkedIn, Twitter, etc.
- "Invite a colleague" rewards for bringing new users.

---

## 12. Future Enhancements

- AI-powered suggestions for agent configuration and prompt optimization.
- Voice command support for dashboard navigation.
- Integration with third-party analytics and CRM tools.
- Custom widgets and plugin marketplace for extensibility.

---

**This UI guide is designed for non-technical users and should be iterated with user feedback.**
