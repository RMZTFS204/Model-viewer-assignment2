document.addEventListener('DOMContentLoaded', () => {
    // Wait until the HTML structure is fully loaded

    // Get the hotspot button element using its ID
    const hotspotButton = document.getElementById('hotspot-1');
    
    // Get the model-viewer element (optional, but good practice for future use)
    const modelViewer = document.getElementById('main-model');

    if (hotspotButton) {
        hotspotButton.addEventListener('click', () => {
            // Find the annotation div inside the clicked button
            const annotation = hotspotButton.querySelector('.Hotspot-Annotation');

            // Toggle the 'visible' class on the annotation div
            // The CSS will handle showing/hiding based on this class
            if (annotation) {
                annotation.classList.toggle('visible');
            }
            
            // OPTIONAL: Smoothly move the camera to focus on the hotspot when clicked
            // You can uncomment and adjust these lines if you want the model to rotate
            // modelViewer.cameraTarget = '0 0.5 0'; // Matches the hotspot's data-position
            // modelViewer.cameraOrbit = '90deg 90deg 1.2m'; 
        });
    } else {
        console.error("Hotspot button with ID 'hotspot-1' not found.");
    }

    // Additional: You might want to remove the 'visible' class when the user rotates the model
    modelViewer.addEventListener('camera-change', () => {
        const annotation = hotspotButton.querySelector('.Hotspot-Annotation');
        if (annotation && annotation.classList.contains('visible')) {
             // annotation.classList.remove('visible'); // Uncomment if you want to hide the popup when the user moves the camera
        }
    });

});