
// Select all FAQ questions
const faqItems = document.querySelectorAll(".faq-item");

// Allow only one FAQ question to be open at a time
faqItems.forEach(item => {
    item.addEventListener("toggle", () => {
        if (item.open) {
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.open = false;
                }
            });
        }
    });
});
