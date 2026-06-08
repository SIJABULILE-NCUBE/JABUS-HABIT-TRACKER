/*Daily Growth Dashboard
Habits focus on:
- Work
- Studies
- Wellness
- Family

    Iv stored All habits in one array.*/

// starter habits

const habits = [
    {
        id: 1,
        name: "Complete Priority Work Tasks",
        category: "Work",
        target: 5,
        streak: 0,
        doneToday: false
    },
    {
        id: 2,
        name: "Respond To Important Emails",
        category: "Work",
        target: 5,
        streak: 0,
        doneToday: false
    },
    {
        id: 3,
        name: "Practice JavaScript On W3Schools",
        category: "Studies",
        target: 7,
        streak: 0,
        doneToday: false
    },
    {
        id: 4,
        name: "Complete Melsoft modules on LMS",
        category: "Studies",
        target: 5,
        streak: 0,
        doneToday: false
    },
    {
        id: 5,
        name: "Exercise For 30 Minutes",
        category: "Wellness",
        target: 5,
        streak: 0,
        doneToday: false
    },
    {
        id: 6,
        name: "Prayer And Reflection",
        category: "Wellness",
        target: 7,
        streak: 0,
        doneToday: false
    },
    {
        id: 7,
        name: "Read With My Children",
        category: "Family",
        target: 5,
        streak: 0,
        doneToday: false
    }
];

const habitForm = document.getElementById("habitForm");
const habitList = document.getElementById("habitList");
const errorMessage = document.getElementById("errorMessage");

// form

function validateForm(name, target, category){

    if(name.trim().length < 3){
        return "Habit name must be at least 3 characters.";
    }

    if(
        target < 1 ||
        target > 7 ||
        !Number.isInteger(Number(target))
    ){
        return "Target must be a whole number between 1 and 7.";
    }

    if(category === ""){
        return "Please select a category.";
    }

    return "";
}

// add habit

function addHabit(name, target, category){

    const habit = {
        id: Date.now(),
        name: name,
        category: category,
        target: Number(target),
        streak: 0,
        doneToday: false
    };

    habits.push(habit);

    renderHabits();
    updateSummary();
}

// delete habit

function deleteHabit(id){

    const index = habits.findIndex(
        habit => habit.id === id
    );

    if(index !== -1){
        habits.splice(index, 1);
    }

    renderHabits();
    updateSummary();
}

// render habits

function renderHabits(){

    habitList.innerHTML = "";

    habits.forEach(habit => {

        const card = document.createElement("div");
        card.classList.add("habit-card");

        const info = document.createElement("div");

        if(habit.doneToday){
            info.classList.add("done");
        }

        info.innerHTML = `
            <h3>${habit.name}</h3>
            <p>Category: ${habit.category}</p>
            <p>Target: ${habit.target} days per week</p>
            <p>🔥 Streak: ${habit.streak} Days</p>
        `;

        const controls = document.createElement("div");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = habit.doneToday;

        checkbox.addEventListener("change", () => {

            if(checkbox.checked){

                habit.doneToday = true;
                habit.streak++;

            }else{

                habit.doneToday = false;

                if(habit.streak > 0){
                    habit.streak--;
                }
            }

            renderHabits();
            updateSummary();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", () => {
            deleteHabit(habit.id);
        });

        controls.appendChild(checkbox);
        controls.appendChild(deleteButton);

        card.appendChild(info);
        card.appendChild(controls);

        habitList.appendChild(card);

    });

}

// update summary

function updateSummary(){

    const totalHabits = habits.length;

    const doneHabits = habits.filter(
        habit => habit.doneToday
    ).length;

    let percentage = 0;

    if(totalHabits > 0){

        percentage = Math.round(
            (doneHabits / totalHabits) * 100
        );
    }

    document.getElementById("totalHabits").textContent =
        totalHabits;

    document.getElementById("doneHabits").textContent =
        doneHabits;

    document.getElementById("completionPercentage").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

// form submit

habitForm.addEventListener("submit", function(event){

    event.preventDefault();

    const name =
        document.getElementById("habitName").value;

    const target =
        document.getElementById("targetDays").value;

    const category =
        document.getElementById("category").value;

    const validationMessage =
        validateForm(name, target, category);

    if(validationMessage){

        errorMessage.textContent =
            validationMessage;

        return;
    }

    errorMessage.textContent = "";

    addHabit(name, target, category);

    habitForm.reset();

});

// show starter habits when page loads

renderHabits();
updateSummary();