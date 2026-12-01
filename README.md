
# Task Management App

## Project Overview

This Task Management App was created for my Per Scholas
JavaScript Review Skills-Based Assessment (SBA).

The application allows users to organize and manage tasks
using JavaScript, HTML, and CSS.

## Features

- Add tasks with a name, category, deadline, and status.
- Display tasks dynamically on the webpage.
- Update task statuses to In Progress or Completed.
- Automatically identify overdue tasks.
- Filter tasks by category and status.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Arrays and Objects
- Event Listeners

## How to Run

1. Download or clone the GitHub repository.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser.
4. Add tasks and use the filters to manage them.

## Notes

Local storage was excluded from this assessment
as instructed. Tasks reset when the page is refreshed.

## Reflection


### Challenges, Solutions, and Improvements

While building my Task Management App, one challenge I faced was getting my tasks to display on the webpage. I noticed that when I clicked the Add Task button, the task appeared in the browser console but not under My Tasks.

I reviewed my JavaScript code and realized I needed to call the `displayTasks()` function after adding a task to the array. Once I added that function call, my tasks appeared correctly.

Another part of the project involved learning how to use conditional statements to identify overdue tasks and the `filter()` method to display tasks based on their category or status. Testing different tasks helped me understand how these functions work together.

If I had more time, I would improve the layout to make the form more responsive on smaller screens. I would also consider adding a delete button so users could remove tasks they no longer need.

This project helped me better understand JavaScript arrays, objects, functions, event listeners, and DOM manipulation.
