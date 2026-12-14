# Motion Dance School — CIT 2208 Front-End Project

## Short Summary Statement:
A simple, multi-page Dance Academy website built with HTML, CSS, JavaScript, and JSON that lets visitors view dance classes, meet instructors, browse a photo gallery, and register for lessons online.

## System Purpose Statement:
The Dance Academy System replaces paper sign-up sheets and manual class inquiries with an organized website. Prospective students can check class schedules, read about teachers, view past studio performances, and fill out an online registration form from a phone or computer.

## How the System Works (Plain Explanation):
Five HTML pages handle the different screens of the website, one CSS file gives every page the same clean design, one JSON file stores the academy’s class and instructor details, and one JavaScript file connects the data to the pages and checks the sign-up form before submission.

## How to run
1. Extract the ZIP folder.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Test every navigation link, the timetable filter, gallery tabs and form validation.



## Notes
- Internet access is needed for Google Fonts, Unsplash images and YouTube embeds.
- The sample YouTube IDs can be replaced in `script.js` with videos chosen by your group.
- The sign-up form is a front-end demonstration. It validates input but does not store submissions. A backend or form service is needed for real registrations.
- The timetable, instructor names and class details are sample project content and can be edited by your group.

## GitHub group workflow
1. Create one shared GitHub repository.
2. Add every group member as a collaborator.
3. Each member should clone the repository and make their own meaningful changes.
4. Each member must commit and push using their own GitHub account. Do not share accounts or copy another member's commits.

# Dance Academy Web Application

A responsive front-end website for a Dance Academy built using **HTML5**, **CSS3**, **JavaScript**, and **JSON**. The platform allows prospective students to explore dance programs, meet the instructors, view the academy gallery, and register for classes online.

---

## PHASE 1: PROJECT DESCRIPTION

## Problem Statement
Many small and medium-sized dance academies still rely on walk-in inquiries, phone calls, and paper registration forms to share class schedules and enroll new students. This manual approach leads to repetitive administrative work, outdated timetable information, misplaced registration forms, and limited visibility for prospective students who want to check available dance styles, instructor backgrounds, and studio activities before visiting in person. There is a need for a simple, centralized web platform that presents accurate academy information and streamlines online student sign-ups.

## General Objective
To design and develop a responsive, multi-page Dance Academy Web System using HTML, CSS, JavaScript, and JSON that showcases dance classes, instructors, and studio activities while enabling prospective students to register online.

## Specific Objectives
To create a centralized digital showcase (index.html, gallery.html): Provide visitors with an engaging home page and photo gallery highlighting studio facilities, recitals, and dance programs.

To organize class schedules and instructor profiles (classes.html, instructors.html, dance.json): Store dance class details and instructor biographies in a structured JSON file and display them dynamically on dedicated web pages.

To simplify student enrollment (signup.html, script.js): Provide an accessible online registration form with client-side validation to ensure students submit complete and accurate sign-up details.

To maintain a consistent, mobile-friendly user interface (style.css): Apply unified styling and responsive layouts across all pages so users can browse easily on both desktop computers and mobile devices.

## In Scope (What the System Covers)

Information Pages: Five interconnected static/dynamic web pages covering Home (index.html), Classes (classes.html), Instructors (instructors.html), Gallery (gallery.html), and Student Sign-Up (signup.html).

Structured Data Storage: Client-side storage of class schedules, fees, and instructor details inside dance.json, loaded dynamically via script.js.

Front-End Form Validation: Basic JavaScript validation on the student registration form to verify required fields (such as student name, contact details, and selected dance class) before submission.

Responsive Design: Unified visual styling and screen adaptation managed through style.css.

## Out of Scope (System Limitations):

Backend Database & Server Processing: The system operates purely on the front end without a server-side database (such as MySQL or PHP) to permanently store submitted registrations.

Online Payment Integration: Class fees are displayed for reference only; automated mobile money (e.g., M-Pesa) or card checkout is not included.

Admin Dashboard & User Logins: Staff cannot edit dance.json through a web login panel, and students do not have personal account portals.



## PHASE 2: Project File Descriptions

Below is a simple breakdown of what each file in the repository does:

* **`index.html` (Home Page):** The main landing page of the website. It welcomes visitors, highlights featured dance programs, and provides quick navigation links to all other sections of the site.
* **`classes.html` (Classes & Schedule Page):** Displays the different dance styles offered by the academy (such as Ballet, Hip-Hop, Contemporary, and Salsa) along with class levels, schedules, and pricing details.
* **`instructors.html` (Instructors Directory Page):** Introduces the academy’s dance teachers, showcasing their photos, dance specialties, teaching experience, and short biographies.
* **`gallery.html` (Photo & Media Gallery Page):** Showcases photos and highlights from student recitals, workshops, studio sessions, and live performances.
* **`signup.html` (Student Registration Page):** Contains an interactive enrollment form where new students enter their personal details, choose a preferred dance class, and submit their registration.
* **`style.css` (Main Stylesheet):** Controls the visual appearance of the entire website—including colors, fonts, page layouts, buttons, spacing, and mobile responsiveness—so every HTML page shares a consistent look.
* **`script.js` (Interactive Functionality):** Adds dynamic behavior to the site, such as loading data from `dance.json`, handling mobile menu toggles, validating the student signup form, and responding to user clicks.
* **`dance.json` (Academy Data Store):** A structured data file that holds information about dance classes, schedules, and instructors in one place so content can be loaded dynamically without rewriting HTML pages.
* **`README.md` (Project Documentation):** Provides an overview of the Dance Academy project and explains the role of each file in the system.

---

## Key Features

* **Multi-Page Navigation:** Smooth switching between Home, Classes, Instructors, Gallery, and Sign-Up pages.
* **Data-Driven Content:** Uses `dance.json` and `script.js` to display structured class and instructor information cleanly.
* **Online Class Registration:** Simple form validation on `signup.html` to ensure students provide complete details before submitting.
* **Consistent Styling:** Unified visual design across all pages managed through `style.css`.

## Photography
- Dance photography is included throughout Home, Classes, Instructors, Gallery and Sign Up.
- The design mixes realistic class/performance photos with more editorial, artistic movement shots.
- Images are loaded from their image-host websites, so an internet connection is required; keep the image source URLs and alt text when editing. For a fully self-contained/offline version, download appropriately licensed images into an `assets/` folder and update the `src` paths.
