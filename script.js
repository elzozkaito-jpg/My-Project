// =================================
// AI JUSTICE PROJECT
// Report System
// =================================

// Get elements
const reportForm = document.getElementById("reportForm");
const problemInput = document.getElementById("problem");
const descriptionInput = document.getElementById("description");
const message = document.getElementById("message");
const reportCount = document.getElementById("reportCount");

// Load saved reports
let reports = [];

try {
    reports = JSON.parse(
        localStorage.getItem("aiJusticeReports")
    ) || [];
} catch (error) {
    reports = [];
}

// Update reports counter
function updateCounter() {
    if (reportCount) {
        reportCount.textContent = reports.length;
    }
}

updateCounter();

// Submit report
if (reportForm) {

    reportForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const problem = problemInput?.value.trim();
        const description = descriptionInput?.value.trim();

        if (!problem || !description) {
            if (message) {
                message.textContent =
                    "من فضلك أكمل جميع البيانات";
            }
            return;
        }

        const newReport = {
            id: Date.now(),
            problem: problem,
            description: description,
            date: new Date().toLocaleString("ar-EG")
        };

        reports.push(newReport);

        try {
            localStorage.setItem(
                "aiJusticeReports",
                JSON.stringify(reports)
            );

            updateCounter();

            if (message) {
                message.textContent =
                    "تم تسجيل البلاغ بنجاح!";
            }

            reportForm.reset();

        } catch (error) {
            if (message) {
                message.textContent =
                    "حدث خطأ أثناء حفظ البلاغ";
            }
        }

    });

}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

console.log("AI JUSTICE is working!");