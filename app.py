#!/usr/bin/env python3
"""
Laser Cutting Design Tool
A web-based tool for generating laser cutting designs using boxes.py
"""

from flask import Flask, render_template, request, send_file, jsonify
import boxes
import io
import sys
from contextlib import redirect_stdout

app = Flask(__name__)

# Default settings
DEFAULT_THICKNESS = 3.0  # 3mm material thickness
DEFAULT_KERF = 0.0  # No kerf compensation by default

@app.route('/')
def index():
    """Render the main interface"""
    # Get available box types from boxes.py
    box_types = get_available_generators()
    return render_template('index.html', box_types=box_types)

@app.route('/generate', methods=['POST'])
def generate():
    """Generate SVG based on parameters"""
    try:
        data = request.json
        box_type = data.get('box_type', 'Box')
        thickness = float(data.get('thickness', DEFAULT_THICKNESS))
        kerf = float(data.get('kerf', DEFAULT_KERF))

        # Get box-specific parameters
        params = data.get('params', {})

        # Create the box generator
        generator_class = boxes.generators.get(box_type)
        if not generator_class:
            return jsonify({'error': f'Unknown box type: {box_type}'}), 400

        # Initialize generator with default arguments
        box = generator_class()
        box.thickness = thickness
        box.burn = kerf

        # Set parameters
        for key, value in params.items():
            if hasattr(box, key):
                setattr(box, key, float(value))

        # Generate SVG
        svg_output = io.BytesIO()
        box.open()
        box.formats.svg.write(svg_output)
        svg_output.seek(0)

        return send_file(
            svg_output,
            mimetype='image/svg+xml',
            as_attachment=True,
            download_name='laser_design.svg'
        )

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/box_params/<box_type>')
def box_params(box_type):
    """Get parameter information for a specific box type"""
    try:
        generator_class = boxes.generators.get(box_type)
        if not generator_class:
            return jsonify({'error': 'Unknown box type'}), 400

        box = generator_class()

        # Get argument parser to extract parameters
        parser = box.argparser()
        params = []

        for action in parser._actions:
            if action.dest not in ['help', 'version', 'output', 'format']:
                param_info = {
                    'name': action.dest,
                    'type': 'number' if action.type in [int, float] else 'text',
                    'default': action.default,
                    'help': action.help or action.dest
                }
                params.append(param_info)

        return jsonify({'parameters': params})

    except Exception as e:
        return jsonify({'error': str(e)}), 500

def get_available_generators():
    """Get list of available box generators from boxes.py"""
    generators = []
    for name, gen_class in sorted(boxes.generators.items()):
        try:
            box = gen_class()
            description = box.__doc__.split('\n')[0] if box.__doc__ else name
            generators.append({
                'name': name,
                'description': description
            })
        except:
            pass
    return generators

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
