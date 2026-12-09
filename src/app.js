// Author: Nathanael White

// Stores schedule items
let scheduleItems = [];

// Stores current item type
let currentItemType = "";

// Stores current item being edited
let currentManageMode = "";

// Stores the index of the item being edited
let editingItemIndex = -1;

// Opens the form with the current item type
function openItemForm(type, title) {
    editingItemIndex = -1;

    currentItemType = type;

    document.getElementById("formTitle").textContent = title;

    document.getElementById("itemForm").style.display = "block";

    document.getElementById("message").textContent = "";
}

// Adds classes, work times, and activities
function addClass() {
    openItemForm("Class", "Add Class");
}

function addWorkTime() {
    openItemForm("Work", "Add Work Time");
}

function addActivity() {
    openItemForm("Activity", "Add Activity");
}

// Adds a study time
function selectStudyTime() {

    document.getElementById("studyForm").style.display = "block";

    document.getElementById("itemForm").style.display = "none";
    document.getElementById("scheduleView").style.display = "none";

    document.getElementById("message").textContent = "";
}

// Edits an item
function editItem() {
    openManageView("edit");
}

// Deletes an item
function deleteItem() {
    openManageView("delete");
}

// Closes the item form
function closeItemForm() {

    document.getElementById("itemForm").style.display = "none";

    // Cancel editing mode without changing the schedule
    editingItemIndex = -1;

    // Reset the form title
    document.getElementById("formTitle").textContent = "Add Item";

    // Clear the form
    document.getElementById("itemName").value = "";
    document.getElementById("itemStart").value = "";
    document.getElementById("itemEnd").value = "";

    // Return to the main menu
    document.getElementById("manageView").style.display = "none";
}

// Closes the study form
function closeStudyForm() {
    document.getElementById("studyForm").style.display = "none";
}

// Closes the schedule
function closeSchedule() {
    document.getElementById("scheduleView").style.display = "none";
}

// Saves an item to the schedule
function saveItem() {

    // Get values from html input
    let name = document.getElementById("itemName").value;
    let day = document.getElementById("itemDay").value;
    let start = document.getElementById("itemStart").value;
    let end = document.getElementById("itemEnd").value;

    // Ensures no missing input
    if (name === "" || start === "" || end === "") {
        document.getElementById("message").textContent =
            "Please fill in all fields!";
        return;
    }

    // Ensures time makes sense
    if (start >= end) {
        document.getElementById("message").textContent =
            "End time must be later than start time!";
        return;
    }

    // Creates a new schedule item
    let newItem = {
        name: name,
        day: day,
        startTime: start,
        endTime: end,
        type: currentItemType
    };

    // If editing, remove the old item
    if (editingItemIndex !== -1) {
        scheduleItems.splice(editingItemIndex, 1);
    }

    // Add the new item
    scheduleItems.push(newItem);

    // Reset editing mode
    editingItemIndex = -1;

    // Gives response
    document.getElementById("message").textContent =
        "Item saved successfully!";

    document.getElementById("itemForm").style.display = "none";

    // Clears the form
    document.getElementById("itemName").value = "";
    document.getElementById("itemStart").value = "";
    document.getElementById("itemEnd").value = "";
}

// Edits or deletes items
function openManageView(mode) {

    document.getElementById("itemForm").style.display = "none";
    document.getElementById("studyForm").style.display = "none";
    document.getElementById("scheduleView").style.display = "none";

    document.getElementById("manageView").style.display = "block";

    document.getElementById("manageTitle").textContent =
        mode === "edit" ? "Edit Item" : "Delete Item";

    document.getElementById("deleteFields").style.display = "none";

    document.getElementById("message").textContent = "";

    let dropdown = document.getElementById("manageItemSelect");

    dropdown.innerHTML = '<option value="">Choose an item</option>';

    scheduleItems.forEach(function(item, index) {

        let option = document.createElement("option");

        option.value = index;

        option.textContent =
            item.name + " (" + item.type + ") - " +
            item.day + " " + item.startTime + "-" + item.endTime;

        dropdown.appendChild(option);
    });

    if (scheduleItems.length === 0) {
        document.getElementById("message").textContent =
            "There are no items in your schedule.";
    }

    // Remember which operation the user selected
    currentManageMode = mode;
}

// Closes the edit or delete menu
function closeManageView() {

    // Hide the management section
    document.getElementById("manageView").style.display = "none";

    // Reset the dropdown
    document.getElementById("manageItemSelect").value = "";

    // Hide the delete button
    document.getElementById("deleteFields").style.display = "none";

    // Reset the management mode
    currentManageMode = "";

    // Clear the message
    document.getElementById("message").textContent = "";
}

// Loads the item to be edited or deleted
function loadSelectedItem() {

    let index = document.getElementById("manageItemSelect").value;

    document.getElementById("deleteFields").style.display = "none";

    if (index === "") {
        return;
    }

    let item = scheduleItems[index];

    if (currentManageMode === "edit") {

        // Remember which item is being edited
        editingItemIndex = Number(index);

        // Fill in the existing Add Item form
        document.getElementById("itemName").value = item.name;
        document.getElementById("itemDay").value = item.day;
        document.getElementById("itemStart").value = item.startTime;
        document.getElementById("itemEnd").value = item.endTime;

        // Keep the original item type
        currentItemType = item.type;

        // Change the form title
        document.getElementById("formTitle").textContent = "Edit Item";

        // Show the Add Item form
        document.getElementById("manageView").style.display = "none";
        document.getElementById("itemForm").style.display = "block";
    }

    if (currentManageMode === "delete") {

        document.getElementById("deleteFields").style.display = "block";
    }
}

// Deletes the selected item
function deleteSelectedItem() {

    let index = document.getElementById("manageItemSelect").value;

    // Make sure an item is selected
    if (index === "") {
        document.getElementById("message").textContent =
            "Please select an item!";
        return;
    }

    // Get the item's name before deleting it
    let itemName = scheduleItems[index].name;

    // Remove the item from the schedule
    scheduleItems.splice(Number(index), 1);

    // Display confirmation
    document.getElementById("message").textContent =
        itemName + " was deleted successfully!";

    // Refresh the dropdown
    openManageView("delete");
}

// Shows available study times
function showAvailableTimes() {

    let day = document.getElementById("studyDay").value;
    let availableTimes = document.getElementById("availableTimes");

    availableTimes.innerHTML = "";

    if (day === "") {
        availableTimes.textContent = "Select a day to see available times.";
        return;
    }

    // Generate one-hour time slots
    for (let hour = 8; hour < 22; hour++) {

        let start = hour.toString().padStart(2, "0") + ":00";
        let end = (hour + 1).toString().padStart(2, "0") + ":00";

        // Check whether the time conflicts with another item
        let conflict = scheduleItems.some(function(item) {

            return item.day === day &&
                   start < item.endTime &&
                   end > item.startTime;

        });

        // Only display available times
        if (!conflict) {

            let button = document.createElement("button");

            button.textContent = start + " - " + end;

            button.onclick = function() {
                saveStudyTime(day, start, end);
            };

            availableTimes.appendChild(button);
            availableTimes.appendChild(document.createElement("br"));
        }
    }

    if (availableTimes.innerHTML === "") {
        availableTimes.textContent = "No available study times for this day.";
    }
}

// Saves the selected study time
function saveStudyTime(day, start, end) {

    let newItem = {
        name: "Study Time",
        day: day,
        startTime: start,
        endTime: end,
        type: "Study"
    };

    scheduleItems.push(newItem);

    document.getElementById("message").textContent =
        "Study time added successfully!";

    document.getElementById("studyForm").style.display = "none";

    document.getElementById("studyDay").value = "";

    document.getElementById("availableTimes").innerHTML = "";
}

// Views the schedule
function viewSchedule() {

    // Hide other sections
    document.getElementById("itemForm").style.display = "none";

    // Show the schedule
    document.getElementById("scheduleView").style.display = "block";

    // Clear the previous schedule display
    let days = [
        "Sunday", "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday"
    ];

    days.forEach(function(day) {
        document.getElementById(day).innerHTML = "";
    });

    // Display each schedule item
    scheduleItems.forEach(function(item) {

        let dayCell = document.getElementById(item.day);

        let entry = document.createElement("p");

        entry.textContent =
            item.name + " (" + item.type + ") " +
            item.startTime + " - " + item.endTime;

        dayCell.appendChild(entry);
    });
}