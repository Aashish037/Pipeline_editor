from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PipelineData(BaseModel):
    """
    Model representing the pipeline data containing nodes and edges.
    """
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

class PipelineAnalysisResult(BaseModel):
    """
    Model representing the result of the pipeline analysis.
    """
    num_nodes: int
    num_edges: int
    is_dag: bool

def is_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    """
    Determines if the provided pipeline (nodes and edges) forms a Directed Acyclic Graph (DAG).
    
    Args:
        nodes: List of node dictionaries.
        edges: List of edge dictionaries.
        
    Returns:
        bool: True if the graph is a DAG, False otherwise.
    """
    # Build adjacency list
    adj = {node['id']: [] for node in nodes}
    for edge in edges:
        source = edge['source']
        target = edge['target']
        if source in adj:
            adj[source].append(target)
    
    # DFS for cycle detection
    visited = set()
    recursion_stack = set()
    
    def has_cycle(node):
        visited.add(node)
        recursion_stack.add(node)
        
        for neighbor in adj.get(node, []):
            if neighbor not in visited:
                if has_cycle(neighbor):
                    return True
            elif neighbor in recursion_stack:
                return True
        
        recursion_stack.remove(node)
        return False
    
    for node in nodes:
        node_id = node['id']
        if node_id not in visited:
            if has_cycle(node_id):
                return False
                
    return True

@app.get('/')
def read_root():
    """
    Root endpoint to check if the API is running.
    """
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse', response_model=PipelineAnalysisResult)
def parse_pipeline(pipeline: PipelineData):
    """
    Parses a pipeline to calculate the number of nodes, number of edges, and whether it forms a DAG.
    
    Args:
        pipeline (PipelineData): The pipeline data with nodes and edges.
        
    Returns:
        dict: Analysis results containing 'num_nodes', 'num_edges', and 'is_dag'.
    """
    logger.info(f"Received pipeline data: {len(pipeline.nodes)} nodes, {len(pipeline.edges)} edges")
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    is_dag_result = is_dag(pipeline.nodes, pipeline.edges)
    logger.info(f"DAG check result: {is_dag_result}")
    
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag_result
    }
