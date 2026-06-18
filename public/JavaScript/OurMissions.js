// OurMission.js

document.addEventListener('DOMContentLoaded', function () {
    // Handle Dropdown Menus
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const toggleLink = dropdown.querySelector('a');
        const dropdownContent = dropdown.querySelector('.dropdown-content');

        // Toggle dropdown on click
        toggleLink.addEventListener('click', function (e) {
            e.preventDefault();
            // Close other open dropdowns
            dropdowns.forEach(otherDropdown => {
                if (otherDropdown !== dropdown) {
                    otherDropdown.querySelector('.dropdown-content').classList.remove('show');
                }
            });
            // Toggle the clicked dropdown
            dropdownContent.classList.toggle('show');
        });
    });

    // Close dropdowns when clicking outside
    window.addEventListener('click', function (e) {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown-content.show').forEach(content => {
                content.classList.remove('show');
            });
        }

        
    });



    // Handle Floating Chat Bubble
    const chatBubble = document.getElementById('chat-bubble');

    chatBubble.addEventListener('click', function () {
        // Check if modal already exists to prevent multiple modals
        if (document.getElementById('chat-modal')) return;

        // Create a simple chat modal
        const modal = document.createElement('div');
        modal.id = 'chat-modal';
        modal.style.position = 'fixed';
        modal.style.bottom = '80px';
        modal.style.right = '20px';
        modal.style.width = '300px';
        modal.style.height = '400px';
        modal.style.backgroundColor = '#fff';
        modal.style.border = '1px solid #ccc';
        modal.style.borderRadius = '10px';
        modal.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
        modal.style.zIndex = '1000';
        modal.style.display = 'flex';
        modal.style.flexDirection = 'column';
        modal.style.overflow = 'hidden';

        // Modal Header
        const modalHeader = document.createElement('div');
        modalHeader.style.backgroundColor = '#3300ff';
        modalHeader.style.color = '#fff';
        modalHeader.style.padding = '10px';
        modalHeader.style.display = 'flex';
        modalHeader.style.justifyContent = 'space-between';
        modalHeader.style.alignItems = 'center';

        const headerTitle = document.createElement('span');
        headerTitle.textContent = 'Chat with Us';

        const closeButton = document.createElement('span');
        closeButton.textContent = '✖';
        closeButton.style.cursor = 'pointer';

        modalHeader.appendChild(headerTitle);
        modalHeader.appendChild(closeButton);

        // Modal Body
        const modalBody = document.createElement('div');
        modalBody.style.flex = '1';
        modalBody.style.padding = '10px';
        modalBody.style.overflowY = 'auto';
        modalBody.innerHTML = `
            <p>Hello! How can we assist you today?</p>
            <!-- You can add more chat functionality here -->
        `;

        // Append header and body to modal
        modal.appendChild(modalHeader);
        modal.appendChild(modalBody);

        // Append modal to body
        document.body.appendChild(modal);

        // Close modal on clicking the close button
        closeButton.addEventListener('click', function () {
            document.body.removeChild(modal);
        });

        
    });
});
