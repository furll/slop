# Laser Cutting Design Tool

A web-based tool for generating laser cutting designs using the powerful [boxes.py](https://github.com/florianfesti/boxes) library.

## Features

- **Web-based interface** - Easy-to-use browser interface
- **Multiple design types** - Access to all boxes.py generators (boxes, shelves, trays, and more)
- **SVG output** - Industry-standard format compatible with most laser cutters
- **Customizable parameters** - Material thickness, kerf compensation, and design-specific dimensions
- **Live preview** - See your design before downloading
- **Default settings** - 3mm material thickness, no kerf compensation

## Installation

### Requirements

- Python 3.8 or higher
- pip

### Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the application:
```bash
python app.py
```

3. Open your browser and navigate to:
```
http://localhost:5000
```

## Usage

1. **Select a design type** from the dropdown menu (e.g., Box, Shelf, Tray)
2. **Configure global settings**:
   - Material Thickness (default: 3mm)
   - Kerf Compensation (default: 0mm)
3. **Adjust design parameters** specific to your chosen design
4. **Click "Generate SVG"** to create and download your design
5. **Preview** the design in the browser before sending to your laser cutter

## Available Design Types

The tool includes access to many design generators:

- **Box** - Simple boxes with various joint types
- **Shelf** - Shelving units with configurable compartments
- **Tray** - Stackable trays
- **ClosedBox** - Fully enclosed boxes
- **FlexBox** - Boxes with living hinges
- **TypeTray** - Organizer trays with dividers
- And many more!

## Material Settings

### Thickness
The material thickness setting (default: 3mm) affects:
- Finger joint sizes
- Tab dimensions
- Overall fit of assembled parts

### Kerf Compensation
Kerf is the width of material removed by the laser beam. Set to 0 by default, but you can adjust based on your laser cutter:
- Typical values: 0.1-0.3mm
- Test with scrap material to find your laser's kerf
- Positive values make parts slightly larger to compensate for material loss

## Tips

- Always test with cardboard or cheap material first
- Measure your material thickness accurately
- Check your laser cutter's kerf and adjust accordingly
- Preview the SVG before cutting
- Keep material thickness and part dimensions proportional

## Technology Stack

- **Backend**: Python 3, Flask
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Generation Engine**: boxes.py library

## License

This tool is a wrapper around boxes.py. Please see the [boxes.py repository](https://github.com/florianfesti/boxes) for licensing information.

## Contributing

Contributions welcome! Feel free to submit issues or pull requests.
