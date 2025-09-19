(function() {
    // Initialize the purchasedUserIds set if not already done
    if (typeof window.purchasedUserIds === 'undefined') {
        window.purchasedUserIds = new Set();
    }

    // Function to update the purchasedUserIds set
    function updatePurchasedUserIds(newIds) {
        window.purchasedUserIds.clear(); // Clear existing IDs
        newIds.forEach(id => window.purchasedUserIds.add(id));
    }

    // Function to check if a user is purchased
    function hasPurchased() {
        const userIdElement = document.querySelector('[data-userid]');
        if (userIdElement) {
            const userId = userIdElement.getAttribute('data-userid');
            return window.purchasedUserIds.has(userId);
        }
        return false;
    }

    // Function to show the floating window
    function showFloatingWindow() {
        // Create and style the floating window
        var floatingWindow = document.createElement('div');
        floatingWindow.style.position = 'fixed';
        floatingWindow.style.top = '10px';
        floatingWindow.style.right = '10px';
        floatingWindow.style.width = '400px';
        floatingWindow.style.height = '400px';
        floatingWindow.style.backgroundColor = '#333'; // Dark mode background
        floatingWindow.style.border = 'none';
        floatingWindow.style.borderRadius = '12px'; // Rounded corners
        floatingWindow.style.padding = '15px';
        floatingWindow.style.boxShadow = '0px 4px 12px rgba(0, 0, 0, 0.5)'; // Subtle shadow
        floatingWindow.style.zIndex = '9999'; // Ensure it stays on top
        floatingWindow.style.overflow = 'auto';
        floatingWindow.style.resize = 'both'; // Enable resizing
        floatingWindow.style.cursor = 'move'; // Enable moving
        floatingWindow.style.transition = 'all 0.3s ease'; // Smooth transition

        // Add functionality to move the window by dragging
        floatingWindow.onmousedown = function (event) {
            var shiftX = event.clientX - floatingWindow.getBoundingClientRect().left;
            var shiftY = event.clientY - floatingWindow.getBoundingClientRect().top;

            document.onmousemove = function (event) {
                floatingWindow.style.left = event.clientX - shiftX + 'px';
                floatingWindow.style.top = event.clientY - shiftY + 'px';
            };

            document.onmouseup = function () {
                document.onmousemove = null;
                document.onmouseup = null;
            };
        };

        floatingWindow.ondragstart = function () {
            return false;
        };

        var isPurchased = hasPurchased();

        if (isPurchased) {
            // Show content for purchased users
            // Create dropdown for selecting file
            var fileDropdown = document.createElement('select');
            fileDropdown.style.width = '100%';
            fileDropdown.style.height = '30px';
            fileDropdown.style.borderRadius = '8px'; // Rounded dropdown
            fileDropdown.style.border = '1px solid #555'; // Dark gray border
            fileDropdown.style.backgroundColor = '#444'; // Dark background for the dropdown
            fileDropdown.style.marginBottom = '10px';
            fileDropdown.style.padding = '5px';
            fileDropdown.style.color = '#FFFFFF'; // White text color
            fileDropdown.style.fontFamily = 'Arial, sans-serif'; // Font styling
            floatingWindow.appendChild(fileDropdown);

            function updateFileDropdown() {
                fileDropdown.innerHTML = ''; // Clear the dropdown first

                var fileListDiv = document.querySelector('#vpl_filelist_content div');
                if (fileListDiv) {
                    var files = fileListDiv.querySelectorAll('a');
                    files.forEach(function(file) {
                        var option = document.createElement('option');
                        option.value = "vpl_file" + file.getAttribute('data-fileid');
                        option.text = file.getAttribute('title');
                        fileDropdown.appendChild(option);
                    });
                }
            }

            updateFileDropdown();

            var fileListContainer = document.querySelector('#vpl_filelist_content');
            var observer = new MutationObserver(updateFileDropdown);
            observer.observe(fileListContainer, { childList: true, subtree: true });

            var textarea = document.createElement('textarea');
            textarea.style.width = '100%';
            textarea.style.height = '200px';
            textarea.style.borderRadius = '8px'; // Rounded textarea
            textarea.style.border = '1px solid #555'; // Dark gray border
            textarea.style.backgroundColor = '#666'; // Dark background for the textarea
            textarea.style.color = '#FFFFFF'; // White text color
            textarea.style.padding = '10px';
            textarea.placeholder = "Paste your code here...";
            textarea.style.fontFamily = 'Arial, sans-serif'; // Font styling
            floatingWindow.appendChild(textarea);

            var submitButton = document.createElement('button');
            submitButton.innerText = "Submit";
            submitButton.style.backgroundColor = '#1E88E5'; // Google Blue
            submitButton.style.color = '#FFFFFF'; // White text
            submitButton.style.border = 'none';
            submitButton.style.borderRadius = '8px'; // Rounded button
            submitButton.style.padding = '10px 15px';
            submitButton.style.cursor = 'pointer';
            submitButton.style.marginTop = '10px';
            submitButton.style.width = '100%';
            submitButton.style.fontWeight = 'bold';
            submitButton.style.transition = 'background-color 0.2s ease';
            submitButton.onmouseover = function() {
                submitButton.style.backgroundColor = '#1565C0'; // Darker blue on hover
            };
            submitButton.onmouseleave = function() {
                submitButton.style.backgroundColor = '#1E88E5';
            };
            floatingWindow.appendChild(submitButton);

            var closeButton = document.createElement('button');
            closeButton.innerText = "Close";
            closeButton.style.backgroundColor = '#D32F2F'; // Google Red
            closeButton.style.color = '#FFFFFF'; // White text
            closeButton.style.border = 'none';
            closeButton.style.borderRadius = '8px'; // Rounded button
            closeButton.style.padding = '10px 15px';
            closeButton.style.cursor = 'pointer';
            closeButton.style.marginTop = '10px';
            closeButton.style.marginLeft = '10px';
            closeButton.style.fontWeight = 'bold';
            closeButton.style.transition = 'background-color 0.2s ease';
            closeButton.onmouseover = function() {
                closeButton.style.backgroundColor = '#C62828'; // Darker red on hover
            };
            closeButton.onmouseleave = function() {
                closeButton.style.backgroundColor = '#D32F2F';
            };
            floatingWindow.appendChild(closeButton);

            function insertCode() {
                var editorId = fileDropdown.value; // Get the selected editor ID
                var editor = ace.edit(editorId);
                var code = textarea.value;
                editor.session.insert({row: 0, column: 0}, code);
                textarea.value = ""; // Clear textarea after insertion
            }

            submitButton.addEventListener('click', function() {
                insertCode();
            });

            textarea.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault(); // Prevent newline in the textarea
                    insertCode();
                }
            });

            closeButton.addEventListener('click', function() {
                floatingWindow.remove(); // Remove the window from the DOM
                observer.disconnect(); // Stop observing when window is closed
            });
        } else {
            // Show message for non-purchased users
            var message = document.createElement('div');
            message.innerText = "You've not purchased this script, please buy it to use it.";
            message.style.color = '#FFFFFF'; // White text
            message.style.marginBottom = '10px';
            floatingWindow.appendChild(message);

            var closeButton = document.createElement('button');
            closeButton.innerText = "Close";
            closeButton.style.backgroundColor = '#D32F2F'; // Google Red
            closeButton.style.color = '#FFFFFF'; // White text
            closeButton.style.border = 'none';
            closeButton.style.borderRadius = '8px'; // Rounded button
            closeButton.style.padding = '10px 15px';
            closeButton.style.cursor = 'pointer';
            closeButton.style.fontWeight = 'bold';
            closeButton.style.transition = 'background-color 0.2s ease';
            closeButton.onmouseover = function() {
                closeButton.style.backgroundColor = '#C62828'; // Darker red on hover
            };
            closeButton.onmouseleave = function() {
                closeButton.style.backgroundColor = '#D32F2F';
            };
            floatingWindow.appendChild(closeButton);

            closeButton.addEventListener('click', function() {
                floatingWindow.remove(); // Remove the window from the DOM
            });
        }

        document.body.appendChild(floatingWindow);
    }

    // Example of updating purchased user IDs
    updatePurchasedUserIds(['42']); // Update with new IDs as needed

    showFloatingWindow();
})();
