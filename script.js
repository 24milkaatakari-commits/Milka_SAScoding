document.addEventListener('DOMContentLoaded', function() {
    // Get all the myth toggle buttons
    const mythToggles = document.querySelectorAll('.myth-toggle');

    // Loop through each button and attach an event listener
    mythToggles.forEach(button => {
        button.addEventListener('click', function() {
            // Get the corresponding fact paragraph which is the next sibling element
            const factParagraph = this.nextElementSibling;
            
            // Get the fact text from the data-fact attribute
            const factText = this.getAttribute('data-fact');

            // Toggle the fact's visibility and content
            if (factParagraph.style.display === 'block') {
                // If the fact is visible, hide it and remove the text
                factParagraph.style.display = 'none';
                factParagraph.textContent = '';
            } else {
                // If the fact is hidden, show it and set the text
                factParagraph.textContent = factText;
                factParagraph.style.display = 'block';
            }
        });
    });
});