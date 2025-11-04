// Laser Cutting Design Tool - Client-side JavaScript

const boxTypeSelect = document.getElementById('boxType');
const thicknessInput = document.getElementById('thickness');
const kerfInput = document.getElementById('kerf');
const generateBtn = document.getElementById('generateBtn');
const statusDiv = document.getElementById('status');
const previewArea = document.getElementById('previewArea');
const customParamsDiv = document.getElementById('customParams');
const boxDescriptionDiv = document.getElementById('boxDescription');

let currentParams = {};

// Load box-specific parameters when type is selected
boxTypeSelect.addEventListener('change', async () => {
    const boxType = boxTypeSelect.value;

    if (!boxType) {
        generateBtn.disabled = true;
        customParamsDiv.innerHTML = '';
        boxDescriptionDiv.innerHTML = '';
        previewArea.innerHTML = '<p class="placeholder">Select a design type to begin</p>';
        return;
    }

    // Get selected option's description
    const selectedOption = boxTypeSelect.options[boxTypeSelect.selectedIndex];
    boxDescriptionDiv.innerHTML = `<strong>${boxType}</strong>`;

    try {
        const response = await fetch(`/box_params/${boxType}`);
        const data = await response.json();

        if (data.error) {
            showStatus('Error loading parameters: ' + data.error, 'error');
            return;
        }

        // Build custom parameter inputs
        customParamsDiv.innerHTML = '<h2>Design Parameters</h2>';
        currentParams = {};

        data.parameters.forEach(param => {
            // Skip some internal parameters
            if (['thickness', 'burn', 'debug', 'reference'].includes(param.name)) {
                return;
            }

            const formGroup = document.createElement('div');
            formGroup.className = 'form-group';

            const label = document.createElement('label');
            label.textContent = param.help || param.name;
            label.htmlFor = 'param_' + param.name;

            const input = document.createElement('input');
            input.type = param.type;
            input.id = 'param_' + param.name;
            input.className = 'form-control';
            input.value = param.default || '';

            if (param.type === 'number') {
                input.step = '0.1';
            }

            formGroup.appendChild(label);
            formGroup.appendChild(input);
            customParamsDiv.appendChild(formGroup);

            currentParams[param.name] = input;
        });

        generateBtn.disabled = false;
        previewArea.innerHTML = '<p class="placeholder">Click "Generate SVG" to create design</p>';

    } catch (error) {
        showStatus('Error: ' + error.message, 'error');
    }
});

// Generate SVG
generateBtn.addEventListener('click', async () => {
    const boxType = boxTypeSelect.value;

    if (!boxType) {
        showStatus('Please select a design type', 'error');
        return;
    }

    // Collect parameters
    const params = {};
    for (const [name, input] of Object.entries(currentParams)) {
        if (input.value) {
            params[name] = input.value;
        }
    }

    const requestData = {
        box_type: boxType,
        thickness: parseFloat(thicknessInput.value),
        kerf: parseFloat(kerfInput.value),
        params: params
    };

    showStatus('Generating design...', 'loading');
    generateBtn.disabled = true;

    try {
        const response = await fetch('/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Generation failed');
        }

        // Get the SVG blob
        const blob = await response.blob();
        const svgText = await blob.text();

        // Display in preview
        previewArea.innerHTML = svgText;

        // Create download link
        const url = window.URL.createObjectURL(new Blob([svgText], { type: 'image/svg+xml' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = `${boxType}_${Date.now()}.svg`;
        a.click();
        window.URL.revokeObjectURL(url);

        showStatus('SVG generated and downloaded successfully!', 'success');

    } catch (error) {
        showStatus('Error: ' + error.message, 'error');
    } finally {
        generateBtn.disabled = false;
    }
});

function showStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = 'status ' + type;

    if (type === 'success') {
        setTimeout(() => {
            statusDiv.textContent = '';
            statusDiv.className = 'status';
        }, 5000);
    }
}
