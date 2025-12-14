# VectorShift Frontend Technical Assessment

## Introduction

This project is a node-based pipeline editor application built with **React** (Frontend) and **FastAPI** (Backend). It allows users to visually design pipelines by dragging and dropping various nodes, connecting them to define data flow, and analyzing the pipeline structure.

The application features a modern, clean UI using Material UI and React Flow, with dynamic node capabilities and real-time backend integration for pipeline analysis.

## Features

- **Visual Pipeline Editor**: Drag-and-drop interface for creating pipelines.
- **Diverse Node Types**: Includes Input, LLM, Output, Text, Transform, Filter, Prompt, Code, and Note nodes.
- **Dynamic Text Nodes**: Text nodes automatically resize based on content and generate dynamic input handles for variables defined in `{{variable}}` format.
- **Pipeline Analysis**: Submitting the pipeline sends the graph to the backend, which calculates the number of nodes and edges and verifies if the graph is a Directed Acyclic Graph (DAG).
- **Clean UI**: Styled with Material UI, featuring a top toolbar, visible connection lines, and zoom controls.

## How to Run

### Prerequisites

- Node.js and npm
- Python 3.8+

### 1. Backend Setup

The backend is a lightweight FastAPI application.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # Activate on Windows:
   .\venv\Scripts\activate
   # Activate on Mac/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   The backend will start at `http://127.0.0.1:8000`.

### 2. Frontend Setup

The frontend is a React application.

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`.

## Frontend Overview

The frontend provides an interactive canvas for building pipelines.

- **Toolbar**: Located at the top, containing all available node types (Input, LLM, Output, Text, etc.) and action buttons (Submit, Clear).
- **Canvas**: The main workspace where you can drag nodes from the toolbar.
- **Connecting Nodes**: Click and drag from a node's right handle (source) to another node's left handle (target) to create a connection.
- **Dynamic Variables**: In Text nodes, typing `{{variableName}}` automatically creates a new input handle on the left side of the node.
- **Submission**: Clicking "Submit" sends the current graph state to the backend for analysis.
- **Controls**: Bottom-left controls allow you to zoom in/out and fit the graph to the screen.

## Backend Overview

The backend processes the pipeline data sent from the frontend.

- **Endpoint**: `POST /pipelines/parse`
- **Functionality**:
  - Receives a list of nodes and edges.
  - Calculates the total number of nodes and edges.
  - Uses Depth-First Search (DFS) to determine if the graph is a Directed Acyclic Graph (DAG) (i.e., contains no cycles).
- **Response**: Returns a JSON object with `num_nodes`, `num_edges`, and `is_dag`.

## Screenshots

### Pipeline Editor Interface

![Pipeline Editor](image1.png)

### Pipeline Analysis Result

![Analysis Result](image2.png)
