import React, { useRef, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const Whiteboard = () => {
    const canvasRef = useRef(null);
    const contextRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const { socket } = useSelector(store => store.socket);
    const { user } = useSelector(store => store.user);
    const { selectedUser } = useSelector(store => store.user);

    useEffect(() => {
        const canvas = canvasRef.current;
        canvas.width = window.innerWidth * 2;
        canvas.height = window.innerHeight * 2;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;

        const context = canvas.getContext("2d");
        context.scale(2, 2);
        context.lineCap = "round";
        context.strokeStyle = "white"; // Drawing color
        context.lineWidth = 5;
        contextRef.current = context;

        // Dusron ki drawing receive karna
        if (socket) {
            socket.on('drawing', (data) => {
                const { x, y, drawing } = data;
                if (drawing) {
                    contextRef.current.lineTo(x, y);
                    contextRef.current.stroke();
                } else {
                    contextRef.current.beginPath();
                    contextRef.current.moveTo(x, y);
                }
            });

            socket.on('clear-canvas', () => {
                contextRef.current.clearRect(0, 0, canvas.width, canvas.height);
            });
        }
    }, [socket]);

    const startDrawing = ({ nativeEvent }) => {
        const { offsetX, offsetY } = nativeEvent;
        contextRef.current.beginPath();
        contextRef.current.moveTo(offsetX, offsetY);
        setIsDrawing(true);
        socket?.emit('drawing', { x: offsetX, y: offsetY, drawing: false });
    };

    const draw = ({ nativeEvent }) => {
        if (!isDrawing) return;
        const { offsetX, offsetY } = nativeEvent;
        contextRef.current.lineTo(offsetX, offsetY);
        contextRef.current.stroke();
        socket?.emit('drawing', { x: offsetX, y: offsetY, drawing: true });
    };

    const stopDrawing = () => {
        contextRef.current.closePath();
        setIsDrawing(false);
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        contextRef.current.clearRect(0, 0, canvas.width, canvas.height);
        socket?.emit('clear-canvas');
    };

    // drawing send to chat 
    const sendToChat = () => {
        const canvas = canvasRef.current;
        const image = canvas.toDataURL("image/png");

        socket?.emit("sendMessage", {
            senderId: user?._id,
            receiverId: selectedUser?._id,
            type: "image",
            image
        });
    };


    return (
        <div className="flex flex-col items-center bg-gray-900 h-screen overflow-hidden">
            <div className="p-4 flex gap-4">
                <button onClick={clearCanvas} className="bg-red-500 px-4 py-2 rounded text-white">Clear Board</button>
                <p className="text-white mt-2">Draw something to share with others!</p>
                <button onClick={sendToChat} className='bg-green-500 px-4 py-2 rounded text-white'>Send to Chat</button>
            </div>
            <canvas
                onMouseDown={startDrawing}
                onMouseUp={stopDrawing}
                onMouseMove={draw}
                ref={canvasRef}
                className="border border-gray-600 bg-black cursor-crosshair"
            />
        </div>
    );
};

export default Whiteboard;