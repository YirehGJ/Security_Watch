# **App Name**: Sentinel Campus

## Core Features:

- User Registration: Allows new users to register by providing name, email, password, and selecting their role (Student, Educator, Emergency). Students and Educators can also specify their blood type from a predefined list. User data is managed in Firestore.
- Simplified Role-Based Access: Allows users to bypass traditional login and directly select their role (Student, Educator, Emergency Response) for instant access to tailored dashboards. User profiles are managed in Firestore.
- Student Dashboard & Reporting: Features an interactive campus map, with a dedicated area for additional content. Includes options to submit tickets to educators, send urgent reports to emergency services, manage user profiles, and receive general alerts via a notification bell. Dynamic data is retrieved from Firestore.
- Educator Dashboard & Communication: Features an interactive campus map, a calendar, and tools to publish news updates for students. Educators can manage student-submitted tickets via a card system and receive notifications for emergency alerts and new student tickets. All data is managed in Firestore.
- Emergency Response Incident Control: A central dashboard for emergency personnel to view incoming incident tickets from students and educators as interactive cards. Includes tools to filter tickets by priority, a simple calendar, and a global alert button to issue urgent notifications to all users. All incident status and updates are managed in Firestore.
- AI-Driven Incident Analysis: Leverages Genkit as a tool to analyze incident descriptions stored in Firestore, determine severity, extract crucial details, and suggest immediate tactical response protocols.
- AI-Powered Communication & Alerts: Utilizes Genkit as a tool to generate drafts for urgent community alerts and official communications, publishing these into Firestore for display across relevant user dashboards.
- User Profile Management: Users can view and update personal information, such as contact details, blood type (if applicable), with data securely stored and retrieved from Firestore.

## Style Guidelines:

- Deep Dark Bases: Primary backgrounds utilize a mix of deep black (#000000) and deep navy blue/purple (#170835) for a high-end, dark-mode cybersecurity aesthetic.
- Accents and Highlights: Vibrant amber-gold (#FCB400) is used for titles, key labels, and interactive elements. A darker amber-gold (#D39200) provides subtle gradient variations. Teal (#33B9E2) and various purples are reserved for glowing effects and status indicators.
- Text Color: Primary information is displayed in white (#FFFFFF). Titles, 'SECURITY WATCH' text, and key labels prominently feature amber-gold (#FCB400).
- Emergency Level Coloring: 'ALTO' is indicated with a strong purple glow, 'MEDIO' with a softer teal (#33B9E2) or amber-gold glow, and 'BAJO' with a subtle glow.
- Panel Buttons: Feature a gold-to-orange gradient (#FCB400 to #D39200) with a glowing edge that dynamically matches the color of its associated main panel.
- Headline and Body Text Font: 'Space Grotesk', a proportional sans-serif typeface, is selected for its modern, computerized, and scientific feel, ensuring clear and legible information in concise segments.
- Application Title: The text 'SECURITY WATCH' is displayed below the logo in amber-gold (#FCB400), serving as a prominent branding element.
- Calendar Text: Days of the week in the calendar are displayed in Spanish ('DOM LUN MAR MIÉ JUE VIE SAB'), with highlighted dates featuring a distinct purple accent.
- Button Labels: 'Ticket' buttons and the 'Salir' (Logout) button feature clean white text for clear readability.
- Vector-style icons from 'Lucide React' are used throughout the application to maintain sharp, scalable visual consistency across all resolutions.
- Application Logo: A powerful vector-style wolf's head illustration symbolizes vigilance, security, and integrity, serving as the core application identifier.
- User Actions: Clear and intuitive icons are used for user actions, including a logout symbol for the 'Salir' button, a notification bell for alerts, and distinct map markers.
- Structured and efficient design with a persistent left sidebar for streamlined navigation, with its content varying based on the user's role (e.g., dashboard, ticket/report submission, profile for students/educators; priority filters and calendar for emergency personnel).
- The main content area dynamically adapts per role, featuring an interactive map (students/educators) occupying approximately 2/3 of the screen with additional content panels below, or a card-based incident management system (emergency personnel) with three primary, distinct rectangular panels for clear data presentation.
- The design is 100% responsive, optimized for various devices with adaptive grids, and includes a mobile-first 'drawer' menu, ensuring alerts and monitoring function perfectly on smartphones and tablets.
- A floating notification bell button is positioned in the top-right corner of the student and educator dashboards for general alerts.
- Subtle yet impactful animations, integrated using Framer Motion, enhance user feedback and overall visual appeal across the dashboard.
- Delicate glowing effects are applied to interactive elements and panels (e.g., button hovers, status changes), with specific panel edges glowing in teal (#33B9E2), vibrant purple, and amber-gold (#FCB400).
- The background of the main area features a subtle, flowing particle wave pattern in purple and blue hues, creating a futuristic and dynamic atmosphere.
- All key elements possess a soft, premium glowing effect to emphasize the high-end, tech-centric nature of the dashboard.