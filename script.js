const planButtons = document.querySelectorAll(".plan-btn");

planButtons.forEach((button) => {
    button.addEventListener("click", () => {

        const selectedPlan = button.dataset.plan;

        alert("You selected the " + selectedPlan + " plan!");

    });
});