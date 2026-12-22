/**
 * ============================================================================
 * DATA ANALYTICS DASHBOARDS CONFIGURATION
 * ============================================================================
 * 
 * Manage your showcase dashboards in this file without modifying any HTML or CSS.
 * 
 * TO ADD A DASHBOARD:
 * 1. Place your dashboard screenshot in your project folder (e.g., "assets/dashboards/sales.png" or "sales.png")
 * 2. Add an object to the DASHBOARDS_DATA array below with the following fields:
 * 
 *    {
 *        id: "unique-id",                      // Unique identifier string
 *        title: "Your Dashboard Title",        // Dashboard name
 *        description: "Short business analysis // Concise description of problem & insights
 *                      description...",
 *        image: "path/to/screenshot.png",      // Screenshot/preview image path
 *        tools: ["Power BI", "SQL", "Excel"],  // Array of tools & technologies
 *        projectUrl: "https://...",            // GitHub repo, live report, or project URL
 *        linkLabel: "View Project ↗"           // Button label (defaults to "View Project ↗")
 *    }
 * 
 * RULE 12 COMPLIANCE:
 * - This array is initialized empty ([]) so no fictional or unapproved dashboards appear.
 * - When empty, the carousel displays a clean, professional placeholder state:
 *   "Your dashboards will appear here once configured"
 * - Simply add your verified projects to the array when ready!
 */

const DASHBOARDS_DATA = [
    /* ========================================================================
     * UNCOMMENT & CONFIGURE WITH YOUR SCREENSHOTS TO DISPLAY YOUR PROJECTS:
     * ========================================================================
     *
     * {
     *     id: "sales-performance",
     *     title: "Sales Performance Dashboard",
     *     description: "A Power BI dashboard tracking revenue trends, regional performance metrics, and sales conversion rates to drive strategic growth.",
     *     image: "sales-dashboard.png", // Add your screenshot file path here
     *     tools: ["Power BI", "Data Modeling", "Visualization", "DAX"],
     *     projectUrl: "https://github.com/Prajna-Gaonkar/Sales-Analysis.git",
     *     linkLabel: "View Project ↗"
     * },
     * {
     *     id: "hr-analytics",
     *     title: "HR Analytics Dashboard",
     *     description: "A comprehensive dashboard analyzing employee demographics, workforce distribution, attrition patterns, and salary satisfaction.",
     *     image: "hr-dashboard.png", // Add your screenshot file path here
     *     tools: ["Power BI", "Reporting", "Dashboard Design", "Excel"],
     *     projectUrl: "https://github.com/Prajna-Gaonkar/HR-Analytics-Dashboard.git",
     *     linkLabel: "View Project ↗"
     * }
     */

    {
        id: "sales-performance",
        title: "Sales Performance Dashboard",
        description: "A Power BI dashboard tracking revenue trends, regional performance metrics, and sales conversion rates to drive strategic growth.",
        image: "sales-dashboard.png", // <-- Your screenshot file name here
        tools: ["Power BI", "Data Modeling", "Visualization", "DAX"],
        projectUrl: "https://github.com/Prajna-Gaonkar/Sales-Analysis.git",
        linkLabel: "View Project ↗"
    },
    {
        id: "sales-performance",
        title: "Sales Performance Dashboard",
        description: "A Power BI dashboard tracking revenue trends, regional performance metrics, and sales conversion rates to drive strategic growth.",
        image: "sales-dashboard.png", // <-- Your screenshot file name here
        tools: ["Power BI", "Data Modeling", "Visualization", "DAX"],
        projectUrl: "https://github.com/Prajna-Gaonkar/Sales-Analysis.git",
        linkLabel: "View Project ↗"
    },
    {
        id: "sales-performance",
        title: "Sales Performance Dashboard",
        description: "A Power BI dashboard tracking revenue trends, regional performance metrics, and sales conversion rates to drive strategic growth.",
        image: "sales-dashboard.png", // <-- Your screenshot file name here
        tools: ["Power BI", "Data Modeling", "Visualization", "DAX"],
        projectUrl: "https://github.com/Prajna-Gaonkar/Sales-Analysis.git",
        linkLabel: "View Project ↗"
    }
];

// Attach to window for global access
if (typeof window !== 'undefined') {
    window.DASHBOARDS_DATA = DASHBOARDS_DATA;
}
