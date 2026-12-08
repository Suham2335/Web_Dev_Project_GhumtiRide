# 🏍️ GhumtiRide – Motorcycle Touring & Trip Planner

**Plan Your Ride. Explore Nepal. Make Every Journey Count.**

## 1. About the Project

GhumtiRide is a motorcycle tour and trip planning site that caters for individuals who love traveling and touring around Nepal.

Motorcycle trip planning does not only require selection of the destination but also other elements such as route selection, fueling needs, costs, accommodation arrangements and other related preparations. GhumtiRide seeks to integrate these activities within the same system.

With its interactive features, users are able to search destinations, plan their trips, estimate their costs, calculate fuel consumption, and store their motorcycle information.

HTML, CSS and JavaScript are the programming languages used for building the website with LocalStorage used to store the information on the user's browser.

## 2. Project Objectives

The primary goals of the GhumtiRide web application are:

- Simplifying the planning process for motorcycle trips.
- Helping riders discover popular destinations for travels in Nepal.
- Providing means for estimating fuel usage and costs of travel.
- Enabling planning of trips that have several intermediate stops.
- Assisting riders in managing motorcycle data and maintenance logs.
- Creating a tool that would allow storing information about trips and travels.
- Developing a user-friendly website for motorcycle travellers.

## 3. Main Features

### 3.1 Dashboard
It displays an overview of trips, plans saved by users and other riding activities.

### 3.2 Trip Planner
Users can create trips using the planner where they select start point, destination and intermediate points. They can see their planned routes, cost estimates and also save the trips.

### 3.3 Route Explorer
Selected motorcycle tour routes in Nepal are displayed in this module. Users can explore and also display them in interactive map format.

### 3.4 Destination Details
This module provides details about selected destinations like Mustang, Pokhara, Manang, Kalinchowk, Sailung, Lumbini, Ilam and Muktinath. It includes destination highlights, images and map locations.

### 3.5 Fuel Calculator
Here users can calculate amount of fuel required and cost estimate with respect to their vehicle's mileage.

### 3.6 Budget Planner
Users can calculate the total cost of the trip with respect to fuel, accommodations, food and other costs involved in the trip.

### 3.7 My Garage
In this module, users can register their vehicles either motorcycles or scooters and input data about the vehicles like make, cc, mileage, tank capacity, etc.

### 3.8 Maintenance Tracker
With this module users can keep track of their maintenance activities.

### 3.9 Trip Checklist
List of important items that the rider must have prior to the journey

### 3.10 Travel Journal
Helps you document your travels and keeps your notes regarding the same.

### 3.11 Settings
Settings to configure website preferences and export the saved data.

## 4. Technologies and Tools Used

| Technology / Tool | Purpose |
|------------------|----------|
| HTML5            | Builds the website structure and content. |
| CSS3             | Resides in charge of the website's design, layout, colors, animations and responsiveness. |
| JavaScript       | Adds interactivity, computations and dynamically loaded content. |
| LocalStorage     | Stores user data and saved records in the browser. |
| Leaflet.js       | Presents interactive maps. |
| OpenStreetMap    | Offers map data and map tiles. |
| OSRM             | Calculates routes based on roads. |
| Wikimedia Commons| Supplies destination photos wherever available. |
| Visual Studio Code| Coding editor used for the website code writing and editing. |
| Live Server      | Runs the website locally for development purposes. |

## 5. Project File Structure

The project is organised into separate HTML, CSS and JavaScript files to make the code easier to understand, manage and maintain.

### 5.1 HTML Files

| File Name        | File Description                                               |
|------------------|---------------------------------------------------------------|
| `index.html`     | The home page that introduces the GhumtiRide and provides entry to the website.       |
| `dashboard.html` | This file shows saved trips and riding activities.          |
| `planner.html`   | This file has the interface where one can plan trips and choose the start point, destination and checkpoints.         |
| `routes.html`    | Displays selected motorcycle routes in Nepal with map features.            |
| `destination.html`| This file shows destination information with pictures and maps.            |
| `fuel.html`      | Shows the fuel consumption and fuel cost calculator.       |
| `budget.html`    | Here one can plan his or her expenses.                  |
| `garage.html`    | Interface for motorcycle or scooter addition and management.            |
| `maintenance.html` | Interface to record and keep track of motorcycle maintenance tasks.       |
| `checklist.html` | Here the user prepares his list of items required for his trip.         |
| `journal.html`   | Travel experience journaling interface.           |
| `settings.html`  | Website settings and data management interface.               |

### 5.2 CSS File

| Filename | Description |
| --- | --- |
| `style.css` | Holds all the styling of the website, including colours, typography, layout, navigation, card, animation and responsiveness. |

### 5.3 JavaScript Files

| File Name 	| Description |
|------	|-------------|
| `script.js` 	| Responsible for primary website functions such as interactions, navigation, trip planning, calculations and other LocalStorage manipulations. |
| `destination.js` 	| In charge of destination-related information, destination pictures, galleries, maps, etc. |
| `upgrade.js` 	| Additional interactive capabilities and enhancements added in the course of development. |

### 5.4 Other Files

| File Name | Description |
|---|---|
| `README.md` | Describes the project, features, technology stack, file hierarchy, and how to run the website. |

## 6. How to Run the Project

GhumtiRide can be downloaded from its GitHub repository and used locally through Visual Studio Code.

Procedure to do this:

**Step 1: Access the GitHub Repository**

Access the GhumtiRide GitHub repository by the help of the repository URL.

**Step 2: Download the Project**

- Click on the **Code** button that is colored green.
- Click on the **Download ZIP** option.

**Step 3: Unzip the Files**

- Find the downloaded ZIP file.
- Right click on the file and choose **Extract all**.
- Extracted files should now be opened in GhumtiRide project folder.

**Step 4: Access in Visual Studio Code**

- Launch the Visual Studio Code application.
- Go to **File→ Open Folder**.
- Access the folder where GhumtiRide was downloaded.

**Step 5: Access Live Server Extension**

- Open the **Extensions** part of Visual Studio Code.
- Search for **Live Server** extension.
- If the Live Server extension is not there, install the extension.

**Step 6: Run the Website**

- Open `index.html` in Visual Studio Code application.
- Right click in any place in the file.
- Choose **Open with Live Server**.
- Website will open in your default web browser.

Now you can explore various sections of GhumtiRide.

## 7. Important Notes and Limitations

- **Internet Connection:** It is needed to access interactive maps, road routing and pictures of destinations.
- **Data Storage:** The web app stores data in browser LocalStorage. Information is stored locally in the browser and not synchronized across multiple devices.
- **Browser Data:** Clearing browser or site data can cause loss of saved information.
- **Route Information:** Routes are calculated with the use of public mapping and routing services. It can be out of date and will not include road closures and restrictions for motorcycles. Users need to check their route prior to traveling.
- **Estimated Expenses:** Costs of fuel, food and accommodation are estimates and may vary based on destination, vehicle and personal preferences.
- **Destination Images:** Destination pictures are pulled from Wikimedia Commons if applicable. Pictures are subject to availability of the external service.
- **External Services:** Map, routing and image functions depend on availability of the corresponding public services.

## 8. Future Improvements

Other elements which can be explored in further developments are:

- The facility to allow users to register and log-in.
- Cloud computing facility with data synchronization.
- Route suggestions which are customized for motorcycles.
- Weather data about selected destinations.
- More destinations guide and touring routes in Nepal.
- Better facilities for sharing tours.
- Maintenance tips and riding stats.

## 9. Conclusion

GhumtiRide was created to ease the process of motorcycle touring and the planning for such tours in Nepal. GhumtiRide contains various useful tools like trip planning, route mapping, fuel calculation, budget planning, motorcycles handling and tour diary.

This project also gave me the opportunity to use my skills in front-end web development using HTML, CSS, and JavaScript in building a web site based on motorcycle touring and tourism in Nepal.

**GhumtiRide – Your Journey, Your Adventure, Your Nepal.** 🏔️