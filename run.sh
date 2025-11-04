#!/bin/bash
# Simple script to run the laser cutting design tool

echo "Starting Laser Cutting Design Tool..."
echo "Installing dependencies if needed..."
pip install -q -r requirements.txt

echo "Starting Flask server..."
echo "Open your browser to: http://localhost:5000"
python app.py
