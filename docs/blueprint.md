# **App Name**: CollabCanvas

## Core Features:

- Real-time Drawing: Enable users to draw freehand on the canvas with varying stroke widths and colors, with changes visible to all collaborators in real time using websocket for synchronized updates.
- Shape Creation and Manipulation: Allow users to create basic shapes (circles, squares, lines, connectors) with options to resize, recolor, and move them around the canvas.
- Board Sharing via Link: Generate unique, shareable links for each whiteboard, enabling easy collaboration. Each link creates a separate room within the application using websockets, maintaining session isolation.
- Zoom and Pan: Implement zoom and pan functionality to allow users to view the canvas in detail and navigate large boards effectively. Remember current zoom factor
- Undo/Redo: Enable undo and redo functionality to revert or reapply previous actions on the canvas.
- Intelligent Shape Connectors: Employ an AI tool to determine the best method of connection and flow between user drawn objects, to maintain logical consistency when items are moved or reoriented.

## Style Guidelines:

- Primary color: Deep Indigo (#663399) to evoke creativity and focus.
- Background color: Light gray (#F0F0F0) for a clean, non-distracting workspace.
- Accent color: Soft Teal (#339989) to highlight interactive elements.
- Font: 'Inter', a sans-serif font that will be used for its modern, machined and neutral look across both headers and body.
- Use a set of simple, consistent, and modern icons for drawing tools and collaboration features.
- Clean and intuitive layout with easily accessible tools and a clear canvas area. Floating toolbars with docking behavior would be appropriate.
- Use subtle animations for drawing actions, shape creation, and tool selections to provide visual feedback to the user.