// Portfolio Configuration - Edit this file to customize all content
const PORTFOLIO_CONFIG = {
    name: "Naina Garg",
    title: "Software Development Engineer II - Frontend",
    specialization: "I build fast, data-heavy web apps with React, TypeScript and Node.js, including GenAI features.",
    availableForWork: true,

    // Centralized skills database with badges
    skills: {
        "HTML5": {
            name: "HTML5",
            class: "skill-html",
            badge: "https://img.shields.io/badge/HTML5-FFFFFF?style=for-the-badge&logo=HTML5&logoColor=black",
            icon: "techs/html"
        },
        "CSS3": {
            name: "CSS3",
            class: "skill-css",
            badge: "https://img.shields.io/badge/CSS3-FFFFFF?style=for-the-badge&logo=data:image/svg%2bxml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhLS0gQ3JlYXRlZCB3aXRoIElua3NjYXBlIChodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy8pIC0tPgoKPHN2ZwogICB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iCiAgIHhtbG5zOmNjPSJodHRwOi8vY3JlYXRpdmVjb21tb25zLm9yZy9ucyMiCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiCiAgIHhtbG5zOmlua3NjYXBlPSJodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy9uYW1lc3BhY2VzL2lua3NjYXBlIgogICB3aWR0aD0iMTAyLjM3MTZtbSIKICAgaGVpZ2h0PSIxNDQuNDk3NzdtbSIKICAgdmlld0JveD0iMCAwIDM2Mi43MzQwMSA1MTEuOTk5OTgiCiAgIGlkPSJzdmczNDc2IgogICB2ZXJzaW9uPSIxLjEiCiAgIGlua3NjYXBlOnZlcnNpb249IjAuOTEgcjEzNzI1IgogICBzb2RpcG9kaTpkb2NuYW1lPSJDU1MzLnN2ZyI+CiAgPGRlZnMKICAgICBpZD0iZGVmczM0NzgiIC8+CiAgPHNvZGlwb2RpOm5hbWVkdmlldwogICAgIGlkPSJiYXNlIgogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiIKICAgICBib3JkZXJjb2xvcj0iIzY2NjY2NiIKICAgICBib3JkZXJvcGFjaXR5PSIxLjAiCiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjAuMCIKICAgICBpbmtzY2FwZTpwYWdlc2hhZG93PSIyIgogICAgIGlua3NjYXBlOnpvb209IjAuMzUiCiAgICAgaW5rc2NhcGU6Y3g9IjE4MS4zNjciCiAgICAgaW5rc2NhcGU6Y3k9IjI1NiIKICAgICBpbmtzY2FwZTpkb2N1bWVudC11bml0cz0icHgiCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ibGF5ZXIxIgogICAgIHNob3dncmlkPSJmYWxzZSIKICAgICBmaXQtbWFyZ2luLXRvcD0iMCIKICAgICBmaXQtbWFyZ2luLWxlZnQ9IjAiCiAgICAgZml0LW1hcmdpbi1yaWdodD0iMCIKICAgICBmaXQtbWFyZ2luLWJvdHRvbT0iMCIKICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjEzNjYiCiAgICAgaW5rc2NhcGU6d2luZG93LWhlaWdodD0iNzA0IgogICAgIGlua3NjYXBlOndpbmRvdy14PSIwIgogICAgIGlua3NjYXBlOndpbmRvdy15PSIyNyIKICAgICBpbmtzY2FwZTp3aW5kb3ctbWF4aW1pemVkPSIxIiAvPgogIDxtZXRhZGF0YQogICAgIGlkPSJtZXRhZGF0YTM0ODEiPgogICAgPHJkZjpSREY+CiAgICAgIDxjYzpXb3JrCiAgICAgICAgIHJkZjphYm91dD0iIj4KICAgICAgICA8ZGM6Zm9ybWF0PmltYWdlL3N2Zyt4bWw8L2RjOmZvcm1hdD4KICAgICAgICA8ZGM6dHlwZQogICAgICAgICAgIHJkZjpyZXNvdXJjZT0iaHR0cDovL3B1cmwub3JnL2RjL2RjbWl0eXBlL1N0aWxsSW1hZ2UiIC8+CiAgICAgICAgPGRjOnRpdGxlPjwvZGM6dGl0bGU+CiAgICAgIDwvY2M6V29yaz4KICAgIDwvcmRmOlJERj4KICA8L21ldGFkYXRhPgogIDxnCiAgICAgaW5rc2NhcGU6bGFiZWw9IkNhbHF1ZSAxIgogICAgIGlua3NjYXBlOmdyb3VwbW9kZT0ibGF5ZXIiCiAgICAgaWQ9ImxheWVyMSIKICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTkzLjYzMywtMjc2LjM2MjIpIj4KICAgIDxnCiAgICAgICBpZD0iZzMwMTMiCiAgICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMTksMjc2LjM2MjIpIj4KICAgICAgPHBvbHlnb24KICAgICAgICAgaWQ9InBvbHlnb24yOTg5IgogICAgICAgICBwb2ludHM9IjQzNy4zNjcsMTAwLjYyIDQwNC4zMjEsNDcwLjgxOSAyNTUuNzc4LDUxMiAxMDcuNjQ0LDQ3MC44NzcgNzQuNjMzLDEwMC42MiAiCiAgICAgICAgIHN0eWxlPSJmaWxsOiMyNjRkZTQiIC8+CiAgICAgIDxwb2x5Z29uCiAgICAgICAgIGlkPSJwb2x5Z29uMjk5MSIKICAgICAgICAgcG9pbnRzPSIzNzYuMDMsNDQ3LjI0NiA0MDQuMjcsMTMwLjg5NCAyNTYsMTMwLjg5NCAyNTYsNDgwLjUyMyAiCiAgICAgICAgIHN0eWxlPSJmaWxsOiMyOTY1ZjEiIC8+CiAgICAgIDxwb2x5Z29uCiAgICAgICAgIGlkPSJwb2x5Z29uMjk5MyIKICAgICAgICAgcG9pbnRzPSIxNTAuMzEsMjY4LjIxNyAxNTQuMzgsMzEzLjYyNyAyNTYsMzEzLjYyNyAyNTYsMjY4LjIxNyAiCiAgICAgICAgIHN0eWxlPSJmaWxsOiNlYmViZWIiIC8+CiAgICAgIDxwb2x5Z29uCiAgICAgICAgIGlkPSJwb2x5Z29uMjk5NSIKICAgICAgICAgcG9pbnRzPSIyNTYsMTc2LjMwNSAyNTUuODQzLDE3Ni4zMDUgMTQyLjEzMiwxNzYuMzA1IDE0Ni4yNiwyMjEuNzE2IDI1NiwyMjEuNzE2ICIKICAgICAgICAgc3R5bGU9ImZpbGw6I2ViZWJlYiIgLz4KICAgICAgPHBvbHlnb24KICAgICAgICAgaWQ9InBvbHlnb24yOTk3IgogICAgICAgICBwb2ludHM9IjI1Niw0MzMuMzk5IDI1NiwzODYuMTUzIDI1NS44MDEsMzg2LjIwNiAyMDUuMjI3LDM3Mi41NSAyMDEuOTk0LDMzNi4zMzMgMTc3LjQxOSwzMzYuMzMzIDE1Ni40MDksMzM2LjMzMyAxNjIuNzcxLDQwNy42MzQgMjU1Ljc5MSw0MzMuNDU3ICIKICAgICAgICAgc3R5bGU9ImZpbGw6I2ViZWJlYiIgLz4KICAgICAgPHBhdGgKICAgICAgICAgaWQ9InBhdGgyOTk5IgogICAgICAgICBkPSJtIDE2MCwwIDU1LDAgMCwyMyAtMzIsMCAwLDIzIDMyLDAgMCwyMyAtNTUsMCB6IgogICAgICAgICBpbmtzY2FwZTpjb25uZWN0b3ItY3VydmF0dXJlPSIwIiAvPgogICAgICA8cGF0aAogICAgICAgICBpZD0icGF0aDMwMDEiCiAgICAgICAgIGQ9Im0gMjI2LDAgNTUsMCAwLDIwIC0zMiwwIDAsNCAzMiwwIDAsNDYgLTU1LDAgMCwtMjEgMzIsMCAwLC00IC0zMiwwIHoiCiAgICAgICAgIGlua3NjYXBlOmNvbm5lY3Rvci1jdXJ2YXR1cmU9IjAiIC8+CiAgICAgIDxwYXRoCiAgICAgICAgIGlkPSJwYXRoMzAwMyIKICAgICAgICAgZD0ibSAyOTIsMCA1NSwwIDAsMjAgLTMyLDAgMCw0IDMyLDAgMCw0NiAtNTUsMCAwLC0yMSAzMiwwIDAsLTQgLTMyLDAgeiIKICAgICAgICAgaW5rc2NhcGU6Y29ubmVjdG9yLWN1cnZhdHVyZT0iMCIgLz4KICAgICAgPHBvbHlnb24KICAgICAgICAgaWQ9InBvbHlnb24zMDA1IgogICAgICAgICBwb2ludHM9IjMxMS43NjEsMzEzLjYyNyAzMDYuNDksMzcyLjUyMSAyNTUuODQzLDM4Ni4xOTEgMjU1Ljg0Myw0MzMuNDM1IDM0OC45MzcsNDA3LjYzNCAzNDkuNjIsMzk5Ljk2MiAzNjAuMjkxLDI4MC40MTEgMzYxLjM5OSwyNjguMjE3IDM2OS41OTcsMTc2LjMwNSAyNTUuODQzLDE3Ni4zMDUgMjU1Ljg0MywyMjEuNzE2IDMxOS44MzEsMjIxLjcxNiAzMTUuNjk5LDI2OC4yMTcgMjU1Ljg0MywyNjguMjE3IDI1NS44NDMsMzEzLjYyNyAiCiAgICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmYiIC8+CiAgICA8L2c+CiAgPC9nPgo8L3N2Zz4K",
            icon: "techs/css"
        },
        "JavaScript": {
            name: "JavaScript",
            class: "skill-javascript",
            badge: "https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black",
            icon: "techs/javascript"
        },
        "TypeScript": {
            name: "TypeScript",
            class: "skill-typescript",
            badge: "https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white"
        },
        "Node.js": {
            name: "Node.js",
            class: "skill-nodejs",
            badge: "https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white"
        },
        "Express": {
            name: "Express",
            class: "skill-express",
            badge: "https://img.shields.io/badge/Express-404040?style=for-the-badge&logo=express&logoColor=white"
        },
        "Temporal": {
            name: "Temporal",
            class: "skill-temporal",
            badge: "https://img.shields.io/badge/Temporal-141414?style=for-the-badge&logo=temporal&logoColor=white"
        },
        "Redis": {
            name: "Redis",
            class: "skill-redis",
            badge: "https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white"
        },
        "Docker": {
            name: "Docker",
            class: "skill-docker",
            badge: "https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white"
        },
        "Java": {
            name: "Java",
            class: "skill-java",
            badge: "https://img.shields.io/badge/JAVA-EDE8D0?style=for-the-badge&logo=data:image/svg%2bxml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4NCjwhLS0gR2VuZXJhdG9yOiBBZG9iZSBJbGx1c3RyYXRvciAxMi4wLjAsIFNWRyBFeHBvcnQgUGx1Zy1JbiAuIFNWRyBWZXJzaW9uOiA2LjAwIEJ1aWxkIDUxNDQ4KSAgLS0+DQo8IURPQ1RZUEUgc3ZnIFBVQkxJQyAiLS8vVzNDLy9EVEQgU1ZHIDEuMS8vRU4iICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiIFsNCgk8IUVOVElUWSBuc19zdmcgImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCgk8IUVOVElUWSBuc194bGluayAiaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+DQpdPg0KPHN2ZyAgdmVyc2lvbj0iMS4xIiBpZD0iTGF5ZXJfMSIgeG1sbnM9IiZuc19zdmc7IiB4bWxuczp4bGluaz0iJm5zX3hsaW5rOyIgd2lkdGg9IjM1NC4zNDYiIGhlaWdodD0iNjU5LjA1NSINCgkgdmlld0JveD0iMCAwIDM1NC4zNDYgNjU5LjA1NSIgb3ZlcmZsb3c9InZpc2libGUiIGVuYWJsZS1iYWNrZ3JvdW5kPSJuZXcgMCAwIDM1NC4zNDYgNjU5LjA1NSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+DQo8Zz4NCgk8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzAwNzRCRCIgZD0iTTExNy4xNTEsMzQ5LjU5MmMwLDAtMTcuMjY1LDEwLjA0OSwxMi4zMDEsMTMuNDQNCgkJYzM1LjgyNCw0LjA5LDU0LjEzLDMuNTAxLDkzLjU5Ni0zLjk1OWMwLDAsMTAuMzk3LDYuNTA0LDI0Ljg5MiwxMi4xMzdDMTU5LjQzOSw0MDkuMTI3LDQ3LjY0NCwzNjkuMDEzLDExNy4xNTEsMzQ5LjU5Mg0KCQlMMTE3LjE1MSwzNDkuNTkyeiIvPg0KCTxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjMDA3NEJEIiBkPSJNMTA2LjMzMSwzMDAuMTA0YzAsMC0xOS4zNjcsMTQuMzM5LDEwLjIyMSwxNy4zOTcNCgkJYzM4LjI3MSwzLjk1MSw2OC40ODMsNC4yNzUsMTIwLjc5Mi01Ljc5MmMwLDAsNy4yMTgsNy4zMzIsMTguNTg1LDExLjMzOUMxNDguOTQzLDM1NC4zNDIsMjkuNzgyLDMyNS41MSwxMDYuMzMxLDMwMC4xMDQNCgkJTDEwNi4zMzEsMzAwLjEwNHoiLz4NCgk8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iI0VBMkQyRSIgZD0iTTE5Ny40OTQsMjE2LjE0NWMyMS44MTgsMjUuMTE1LTUuNzIxLDQ3LjY5Ny01LjcyMSw0Ny42OTcNCgkJczU1LjM2Ny0yOC41NzcsMjkuOTQ1LTY0LjM4Yy0yMy43NTItMzMuMzczLTQxLjk2Mi00OS45NTEsNTYuNjIzLTEwNy4xMjRDMjc4LjM0Miw5Mi4zMzgsMTIzLjU4NywxMzAuOTc5LDE5Ny40OTQsMjE2LjE0NQ0KCQlMMTk3LjQ5NCwyMTYuMTQ1eiIvPg0KCTxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjMDA3NEJEIiBkPSJNMzE0LjU0MiwzODYuMjAyYzAsMCwxMi43ODEsMTAuNTM2LTE0LjA3NywxOC42ODQNCgkJYy01MS4wNzEsMTUuNDY5LTIxMi42MDQsMjAuMTM1LTI1Ny40NywwLjYxOWMtMTYuMTE3LTcuMDIsMTQuMTIxLTE2Ljc1LDIzLjYzNS0xOC44MDVjOS45Mi0yLjE0NiwxNS41ODQtMS43NTQsMTUuNTg0LTEuNzU0DQoJCWMtMTcuOTM3LTEyLjYzMS0xMTUuOTM1LDI0LjgwNy00OS43NzIsMzUuNTQ0QzIxMi44NzEsNDQ5LjczNiwzNjEuMzM3LDQwNy4zMTcsMzE0LjU0MiwzODYuMjAyTDMxNC41NDIsMzg2LjIwMnoiLz4NCgk8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzAwNzRCRCIgZD0iTTEyNS40NiwyNDguODIyYzAsMC04Mi4xNTUsMTkuNTE5LTI5LjA5MiwyNi42MTMNCgkJYzIyLjQxMiwyLjk5OSw2Ny4wNjMsMi4zMDksMTA4LjY4NS0xLjE4M2MzNC4wMDYtMi44NTQsNjguMTMzLTguOTU4LDY4LjEzMy04Ljk1OHMtMTEuOTgyLDUuMTQtMjAuNjU3LDExLjA2DQoJCUMxNjkuMDg1LDI5OC4zMDEsNy45MTcsMjg4LjA4LDU0LjMyMiwyNjUuNjQyQzkzLjU0OSwyNDYuNjY1LDEyNS40NiwyNDguODIyLDEyNS40NiwyNDguODIyTDEyNS40NiwyNDguODIyeiIvPg0KCTxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjMDA3NEJEIiBkPSJNMjcyLjg0NiwzMzEuMTk4Yzg0LjgxOC00NC4wNjMsNDUuNTk3LTg2LjQxMiwxOC4yMjMtODAuNzA4DQoJCWMtNi42OTQsMS4zOTctOS42OTcsMi42MDctOS42OTcsMi42MDdzMi40OTQtMy45MDcsNy4yNDMtNS41ODhjNTQuMTU1LTE5LjAzLDk1Ljc5NCw1Ni4xNDYtMTcuNDY0LDg1LjkxOQ0KCQlDMjcxLjE1LDMzMy40MjgsMjcyLjQ1MywzMzIuMjQ4LDI3Mi44NDYsMzMxLjE5OEwyNzIuODQ2LDMzMS4xOTh6Ii8+DQoJPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNFQTJEMkUiIGQ9Ik0yMjEuNzE5LDBjMCwwLDQ2Ljk2Myw0Ni45OS00NC41NTcsMTE5LjIyNw0KCQljLTczLjM5Myw1Ny45NjktMTYuNzM0LDkxLjAwOS0wLjAyNiwxMjguNzc4Yy00Mi44NDUtMzguNjUzLTc0LjI3MS03Mi42ODQtNTMuMTkyLTEwNC4zNTINCgkJQzE1NC44OTgsOTcuMTc0LDI0MC42NjMsNzQuNjMyLDIyMS43MTksMEwyMjEuNzE5LDB6Ii8+DQoJPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiMwMDc0QkQiIGQ9Ik0xMzMuNzk5LDQ1MC42MzdjODEuMzk3LDUuMjA0LDIwNi40MjYtMi44OTYsMjA5LjM4NS00MS40MTUNCgkJYzAsMC01LjY4OCwxNC42MDItNjcuMjc2LDI2LjE4OGMtNjkuNDgxLDEzLjA4MS0xNTUuMTk3LDExLjU1OC0yMDYuMDE2LDMuMTY3QzY5Ljg5Miw0MzguNTc3LDgwLjMwMyw0NDcuMTk0LDEzMy43OTksNDUwLjYzNw0KCQlMMTMzLjc5OSw0NTAuNjM3eiIvPg0KCTxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjRUEyRDJFIiBkPSJNMzM5LjQyNiw1MTkuNzE2aC0yLjQ3OXYtMS4zODVoNi42NzZ2MS4zODVoLTIuNDY5djYuOTI4aC0xLjcyOQ0KCQlWNTE5LjcxNkwzMzkuNDI2LDUxOS43MTZMMzM5LjQyNiw1MTkuNzE2eiBNMzUyLjc1Niw1MjAuMDY3aC0wLjAzMmwtMi40NjEsNi41NzZoLTEuMTMybC0yLjQ0Ni02LjU3NmgtMC4wMjV2Ni41NzZoLTEuNjM4di04LjMxMw0KCQloMi40MDJsMi4yNjQsNS44ODVsMi4yNzEtNS44ODVoMi4zODh2OC4zMTNoLTEuNTlWNTIwLjA2N0wzNTIuNzU2LDUyMC4wNjd6Ii8+DQoJPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNFQTJEMkUiIGQ9Ik0xMjAuNDYxLDU5Ny44MTNjLTcuNjc2LDYuNjU0LTE1Ljc5MywxMC4zOTYtMjMuMDc5LDEwLjM5Ng0KCQljLTEwLjM3OCwwLTE2LjAwNy02LjIzNi0xNi4wMDctMTYuMjE2YzAtMTAuODAzLDYuMDI3LTE4LjcxLDMwLjE2My0xOC43MWg4LjkyM1Y1OTcuODEzTDEyMC40NjEsNTk3LjgxM0wxMjAuNDYxLDU5Ny44MTN6DQoJCSBNMTQxLjY1LDYyMS43MTZWNTQ3LjcyYzAtMTguOTE1LTEwLjc4Ny0zMS4zOTYtMzYuNzgyLTMxLjM5NmMtMTUuMTY4LDAtMjguNDY3LDMuNzUtMzkuMjc4LDguNTI1bDMuMTExLDEzLjEwNg0KCQljOC41MTUtMy4xMjcsMTkuNTI2LTYuMDMxLDMwLjMzNy02LjAzMWMxNC45NzgsMCwyMS40MjMsNi4wMzEsMjEuNDIzLDE4LjUwNXY5LjM1NmgtNy40ODVjLTM2LjM4MywwLTUyLjc5OCwxNC4xMS01Mi43OTgsMzUuMzM2DQoJCWMwLDE4LjI4NSwxMC44MTksMjguNjgyLDMxLjE4NSwyOC42ODJjMTMuMDg4LDAsMjIuODctNS40MDUsMzIuMDAxLTEzLjMxNWwxLjY2MywxMS4yMjhIMTQxLjY1TDE0MS42NSw2MjEuNzE2eiIvPg0KCTxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjRUEyRDJFIiBkPSJNMjEyLjM2Miw2MjEuNzE2aC0yNi40MjNsLTMxLjgwNy0xMDMuNTAyaDIzLjA3N2wxOS43NDMsNjMuNg0KCQlsNC4zOTEsMTkuMTA5YzkuOTY1LTI3LjYzOSwxNy4wMzItNTUuNzAxLDIwLjU2Ni04Mi43MDloMjIuNDQ1QzIzOC4zNTIsNTUyLjI5NCwyMjcuNTIzLDU4OS43MDYsMjEyLjM2Miw2MjEuNzE2TDIxMi4zNjIsNjIxLjcxNnoNCgkJIi8+DQoJPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNFQTJEMkUiIGQ9Ik0zMTMuNzU1LDU5Ny44MTNjLTcuNzAxLDYuNjU0LTE1LjgyLDEwLjM5Ni0yMy4wODYsMTAuMzk2DQoJCWMtMTAuMzgyLDAtMTYuMDExLTYuMjM2LTE2LjAxMS0xNi4yMTZjMC0xMC44MDMsNi4wMzktMTguNzEsMzAuMTU0LTE4LjcxaDguOTQyVjU5Ny44MTNMMzEzLjc1NSw1OTcuODEzTDMxMy43NTUsNTk3LjgxM3oNCgkJIE0zMzQuOTUxLDYyMS43MTZWNTQ3LjcyYzAtMTguOTE1LTEwLjgxOC0zMS4zOTYtMzYuNzg5LTMxLjM5NmMtMTUuMTg4LDAtMjguNDg0LDMuNzUtMzkuMjk1LDguNTI1bDMuMTE2LDEzLjEwNg0KCQljOC41MTktMy4xMjcsMTkuNTQ1LTYuMDMxLDMwLjM1NS02LjAzMWMxNC45NiwwLDIxLjQxNiw2LjAzMSwyMS40MTYsMTguNTA1djkuMzU2aC03LjQ4NWMtMzYuMzkxLDAtNTIuODAxLDE0LjExLTUyLjgwMSwzNS4zMzYNCgkJYzAsMTguMjg1LDEwLjgwNCwyOC42ODIsMzEuMTY5LDI4LjY4MmMxMy4wOTksMCwyMi44NjItNS40MDUsMzIuMDE4LTEzLjMxNWwxLjY3NCwxMS4yMjhIMzM0Ljk1MUwzMzQuOTUxLDYyMS43MTZ6Ii8+DQoJPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNFQTJEMkUiIGQ9Ik0zNi45NDEsNjM5LjMwNmMtNi4wMzcsOC44MjEtMTUuOCwxNS44MDktMjYuNDc5LDE5Ljc0OQ0KCQlMMCw2NDYuNzMxYzguMTM1LTQuMTc4LDE1LjEwMy0xMC45MTIsMTguMzQ1LTE3LjE4MmMyLjc5Ni01LjU4OSwzLjk2LTEyLjc3MywzLjk2LTI5Ljk3MVY0ODEuMzk4aDIyLjUxOXYxMTYuNTUxDQoJCUM0NC44MjQsNjIwLjk1LDQyLjk4OCw2MzAuMjQ5LDM2Ljk0MSw2MzkuMzA2TDM2Ljk0MSw2MzkuMzA2eiIvPg0KPC9nPg0KPC9zdmc+DQo="
        },
        "Spring Boot": {
            name: "Spring Boot",
            class: "skill-springboot",
            badge: "https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white"
        },
        "NeonDB": {
            name: "NeonDB",
            class: "skill-database",
            badge: "https://img.shields.io/badge/NEON_DB-20232A?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB2ZXJzaW9uPSIxLjIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDU4IDU3IiB3aWR0aD0iNTgiIGhlaWdodD0iNTciPgoJPHRpdGxlPk5lb24gTG9nb21hcmsgQ29sb3IsIExpZ2h0IEJhY2tncm91bmQgLSBodHRwczovL25lb24udGVjaDwvdGl0bGU+Cgk8ZGVmcz4KCQk8bGluZWFyR3JhZGllbnQgaWQ9ImcxIiB4Mj0iMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoLTUwLjAzMiwtNTcuNjUyLDYyLjQ2NiwtNTQuMjEsNTcuNTg4LDU3KSI+CgkJCTxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzJlZjUxYyIgc3RvcC1vcGFjaXR5PSIxIi8+CgkJCTxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzJlZjUxYyIgc3RvcC1vcGFjaXR5PSIwIi8+CgkJPC9saW5lYXJHcmFkaWVudD4KCQk8bGluZWFyR3JhZGllbnQgaWQ9ImcyIiB4Mj0iMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoLTM0LjAxMSwtMTMuNDA0LDEzLjgxMiwtMzUuMDQ2LDU3LjQ2MSw1Ni45NjYpIj4KCQkJPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDAwMDAwIiBzdG9wLW9wYWNpdHk9Ii45Ii8+CgkJCTxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFhMWExYSIgc3RvcC1vcGFjaXR5PSIwIi8+CgkJPC9saW5lYXJHcmFkaWVudD4KCTwvZGVmcz4KCTxzdHlsZT4KCQkuczAgeyBmaWxsOiAjMzJjMGVkIH0gCgkJLnMxIHsgZmlsbDogdXJsKCNnMSkgfSAKCQkuczIgeyBvcGFjaXR5OiAuMztmaWxsOiB1cmwoI2cyKSB9IAoJCS5zMyB7IGZpbGw6ICM2M2Y2NTUgfSAKCTwvc3R5bGU+Cgk8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsYXNzPSJzMCIgZD0ibTAgOS44YzAtNS40IDQuNC05LjggOS45LTkuOGgzNy43YzUuNCAwIDkuOSA0LjQgOS45IDkuOHYzMS44YzAgNS42LTcuMiA4LTEwLjcgMy42bC0xMC44LTEzLjl2MTYuOWMwIDQuOC00IDguOC05IDguOGgtMTcuMWMtNS41IDAtOS45LTQuNC05LjktOS44em05LjktMmMtMS4xIDAtMiAwLjktMiAydjM3LjNjMCAxLjEgMC45IDIgMiAyaDE3LjRjMC42IDAgMC43LTAuNSAwLjctMXYtMjIuNWMwLTUuNyA3LjItOC4xIDEwLjctMy43bDEwLjggMTMuOXYtMjZjMC0xLjEgMC4xLTItMS0yeiIvPgoJPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGFzcz0iczEiIGQ9Im0wIDkuOGMwLTUuNCA0LjQtOS44IDkuOS05LjhoMzcuN2M1LjQgMCA5LjkgNC40IDkuOSA5Ljh2MzEuOGMwIDUuNi03LjIgOC0xMC43IDMuNmwtMTAuOC0xMy45djE2LjljMCA0LjgtNCA4LjgtOSA4LjhoLTE3LjFjLTUuNSAwLTkuOS00LjQtOS45LTkuOHptOS45LTJjLTEuMSAwLTIgMC45LTIgMnYzNy4zYzAgMS4xIDAuOSAyIDIgMmgxNy40YzAuNiAwIDAuNy0wLjUgMC43LTF2LTIyLjVjMC01LjcgNy4yLTguMSAxMC43LTMuN2wxMC44IDEzLjl2LTI2YzAtMS4xIDAuMS0yLTEtMnoiLz4KCTxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xhc3M9InMyIiBkPSJtMCA5LjhjMC01LjQgNC40LTkuOCA5LjktOS44aDM3LjdjNS40IDAgOS45IDQuNCA5LjkgOS44djMxLjhjMCA1LjYtNy4yIDgtMTAuNyAzLjZsLTEwLjgtMTMuOXYxNi45YzAgNC44LTQgOC44LTkgOC44aC0xNy4xYy01LjUgMC05LjktNC40LTkuOS05Ljh6bTkuOS0yYy0xLjEgMC0yIDAuOS0yIDJ2MzcuM2MwIDEuMSAwLjkgMiAyIDJoMTcuNGMwLjYgMCAwLjctMC41IDAuNy0xdi0yMi41YzAtNS43IDcuMi04LjEgMTAuNy0zLjdsMTAuOCAxMy45di0yNmMwLTEuMSAwLjEtMi0xLTJ6Ii8+Cgk8cGF0aCBjbGFzcz0iczMiIGQ9Im00Ny42IDBjNS40IDAgOS45IDQuNCA5LjkgOS44djMxLjhjMCA1LjYtNy4yIDgtMTAuNyAzLjZsLTEwLjgtMTMuOXYxNi45YzAgNC44LTQgOC44LTkgOC44IDAuNiAwIDEtMC40IDEtMXYtMzAuNGMwLTUuNiA3LjItOCAxMC43LTMuNmwxMC44IDEzLjl2LTMzLjljMC0xLjEtMC45LTItMS45LTJ6Ii8+Cjwvc3ZnPg=="
        },
        "Python": {
            name: "Python",
            class: "skill-python",
            badge: "https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white"
        },
        "Redux": {
            name: "Redux",
            class: "skill-redux",
            badge: "https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white"
        },
        "JEST": {
            name: "JEST",
            class: "skill-jest",
            badge: "https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white"
        },
        "AngularJS": {
            name: "AngularJS",
            class: "skill-angularjs",
            badge: "https://img.shields.io/badge/AngularJS-E23237?style=for-the-badge&logo=angularjs&logoColor=white"
        },
        "ReactJS": {
            name: "ReactJS",
            class: "skill-reactjs",
            badge: "https://img.shields.io/badge/ReactJS-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"
        },
        "Web Scraping": {
            name: "Web Scraping",
            class: "skill-scraping",
            badge: "https://img.shields.io/badge/Web_Scraping-FF6B6B?style=for-the-badge&logo=python&logoColor=white"
        },
        "Data Mining": {
            name: "Data Mining",
            class: "skill-mining",
            badge: "https://img.shields.io/badge/Data_Mining-4ECDC4?style=for-the-badge&logo=python&logoColor=white"
        }
    },

    navigation: [
        {
            id: "top",
            label: "Home",
            href: "#/",
            order: 1,
            isActive: true,
            sectionId: null
        },
        {
            id: "about-me",
            label: "About Me",
            href: "#/about-me",
            order: 2,
            isActive: true,
            sectionId: "about-me"
        },
        {
            id: "experience",
            label: "Work Experience",
            href: "#/experience",
            order: 3,
            isActive: true,
            sectionId: "experience"
        },
        {
            id: "projects",
            label: "Projects",
            href: "#/projects",
            order: 4,
            isActive: true,
            sectionId: "projects"
        }
    ],

    sections: {
        about: "About Me",
        experience: "Work Experience",
        projects: "Projects",
        contact: "Contact"
    },

    ui: {
        availableBadge: "Available for work!",
        downloadResume: "Download Resume",
        linkedInButton: "LinkedIn",
        connectLinkedIn: "Connect on LinkedIn",
        githubButton: "GitHub"
    },

    aboutMe: {
        greeting: "Naina Garg 👋",
        bio: "Frontend engineer with 3.5+ years of experience building data-heavy web applications in React and TypeScript at MediaMelon and Incedo, after an internship at Amazon. Recent results: 50% faster page loads, 40% faster dashboards and a 30% smaller bundle. I also build GenAI features, including Gemini-powered error explanations and a conversational AI chatbot UI, and use AI tools like Claude Code in my daily workflow. Beyond the frontend, I work with Node.js, Python, FastAPI, Spring Boot and SQL. Microsoft Certified: Azure Fundamentals (AZ-900) and first prize in the IEEE Top Coders Challenge (intra-college).",
        profileImage: "assets/profile.jpeg"
    },

    links: {
        website: "#",
        linkedin: "https://www.linkedin.com/in/naina-garg19/",
        github: "https://github.com/Nainagarg19",
        leetcode: "https://leetcode.com/u/naina_garg/",
        email: "mailto:gargnaina19@gmail.com",
        resume: "/assets/Naina_Garg_Resume.pdf"
    },

    experience: [
        {
            date: "Oct 2024 - Present",
            title: "Software Development Engineer II - Frontend",
            company: "MediaMelon",
            highlights: [
                "Engineered **low-latency visualizations** that turn complex streaming data into business insights for **global OTT brands**.",
                "Boosted frontend speed with **React Query** caching, incremental fetching and merged widget queries (10 to 6): **50% faster page loads**, **40% faster dashboards** and a **30% smaller bundle**.",
                "Integrated **Google Gemini** for AI-generated error explanations, and built an **AI-driven real-time session viewer** for **40% faster** issue resolution.",
                "Architected **URL state persistence** so shared links reproduce the exact view, and built **Role-Based Access Control (RBAC)** into the UI.",
                "Hardened production reliability with **Sentry** error tracking and **8-second timeouts** on real-time API calls.",
                "Integrated AI tools like **Claude Code** into the workflow, boosting feature delivery and test coverage by **90%**."
            ],
            tags: ["ReactJS", "TypeScript", "JavaScript", "Node.js", "HTML5", "CSS3", "PrimeReact", "Highcharts", "PrimeFlex"],
            position: "left"
        },
        {
            date: "Mar 2023 - Sep 2024",
            title: "Software Engineer",
            company: "Incedo Inc.",
            highlights: [
                "Built and maintained the frontend of Incedo Lighthouse's **decision automation platform**, cutting UI defects by **20%**.",
                "Implemented the UI for a **conversational AI chatbot**, allowing users to perform actions and access information intuitively.",
                "Enhanced UX with a **dark theme**, catering to user preferences and customizations.",
                "Achieved **80% code coverage** by enforcing policy-as-code principles with **Jest**, ensuring platform reliability."
            ],
            tags: ["HTML5", "CSS3", "JavaScript", "ReactJS", "Redux", "RESTful APIs", "JEST"],
            position: "right"
        },
        {
            date: "Feb 2022 - Jun 2022",
            title: "Software Development Engineer Intern",
            company: "Amazon",
            highlights: [
                "Led migration of the legacy **KisanPOReceive** tool from **AngularJS to ReactJS**, improving maintainability and extensibility.",
                "Adopted the ReactJS-based **Meridian** framework's modular architecture to manage **40K+ orders** with **5x productivity**."
            ],
            tags: ["HTML5", "CSS3", "JavaScript", "AngularJS", "ReactJS", "JEST"],
            position: "left"
        },
        {
            date: "Feb 2021 - Jul 2021",
            title: "High Performance Computing Intern",
            company: "Centre for Development of Advanced Computing (C-DAC)",
            highlights: [
                "Worked on the project **Julia - HPC Programming Language analysis**.",
                "Implemented **multi-threaded programming** in the Julia programming language."
            ],
            tags: ["Julia", "High Performance Computing"],
            position: "right"
        },
        {
            date: "Feb 2021 - Jun 2021",
            title: "Data Mining Intern",
            company: "Volumetree Technologies",
            highlights: [
                "Designed and implemented **Python web scraping** scripts that extract data for **30,000 businesses** (200 records/minute).",
                "Gave leadership data-driven insights and reduced manual effort by **80%**."
            ],
            tags: ["Python", "Web Scraping", "Data Mining"],
            position: "left"
        }
    ],

    projects: [
        {
            title: "Hotel Offer Orchestrator",
            description: "Built an Express and TypeScript service that fetches hotel offers from two mock suppliers, merges them in a Temporal workflow and keeps the lowest price when both list the same hotel. Results are stored in Redis for price-range filtering, and the whole stack runs with Docker Compose.",
            tags: ["TypeScript", "Node.js", "Express", "Temporal", "Redis", "Docker"],
            image: "assets/hotel-project.svg",
            githubUrl: "https://github.com/Nainagarg19/Hotel-Offer-Orchestrator",
            liveUrl: ""
        },
        {
            title: "Smart Inventory Management System",
            description: "Engineered a scalable backend for a smart inventory management system using SpringBoot (Java, RESTful APIs, NeonDB), featuring role-based access control for enhanced security (Admin/Employee personas). Implemented godown management with employee assignment, comprehensive inwards/outwards tracking for stock analysis.",
            tags: ["Java", "Spring Boot", "RESTful APIs", "NeonDB"],
            image: "assets/inventory-project.jpg",
            githubUrl: "https://github.com/Nainagarg19/backend-smart-inventory-management",
            liveUrl: ""
        },
        {
            title: "Pathfinding Visualizer",
            description: "Developed an interactive real-time visualization of Dijkstra's algorithm using HTML, CSS, and JavaScript, showcasing its dynamic execution and enhancing user understanding of dynamic pathfinding processes. Built user-friendly interface with dynamic barrier creation, enhancing simulation realism & user control, like Google Maps.",
            tags: ["HTML5", "CSS3", "JavaScript"],
            image: "assets/pathfinder-project.jpg",
            githubUrl: "https://github.com/Nainagarg19/Pathfinding-visualizer",
            liveUrl: ""
        }
    ],

    contact: {
        headline: "Ready to bring your ideas to life?",
        subheadline: "I can help drive your project or join your team."
    },

    footer: {
        copyright: "2027 Naina Garg. All rights reserved."
    },

    seo: {
        title: "Naina Garg - Software Development Engineer II (Frontend)",
        description: "Frontend engineer with 3.5+ years of experience building fast, data-heavy web apps in React, TypeScript and Node.js, including GenAI features.",
        author: "Naina Garg",
        ogImage: "assets/profile.jpeg",
        ogImageAlt: "Naina Garg - Software Development Engineer II (Frontend)"
    }
};

if (typeof window !== 'undefined') window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;

