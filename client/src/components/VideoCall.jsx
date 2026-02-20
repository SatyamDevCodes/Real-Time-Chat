import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useSelector } from 'react-redux';

const VideoCall = () => {
    const { roomId } = useParams();
    const navigate = useNavigate();
    const { authUser } = useSelector(store => store.user);

    const myMeeting = async (element) => {
        const appID = 1630245794; //  AppID 
        const serverSecret = "4c78641ee28c6d1d94dc8817b77fc324a35d0303b7105d6afe1d2d4cee3c59ee"; //  AppSign 
        
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
            appID, 
            serverSecret, 
            roomId, 
            authUser?._id, 
            authUser?.fullName
        );

        const zp = ZegoUIKitPrebuilt.create(kitToken);
        zp.joinRoom({
            container: element,
            sharedLinks: [{
                name: 'Copy link',
                url: window.location.protocol + '//' + window.location.host + window.location.pathname,
            }],
            scenario: {
                mode: ZegoUIKitPrebuilt.OneONoneCall,
            },
            showScreenSharingButton: true,
            onLeaveRoom: () => navigate('/'), // Call katne par home par wapas
        });
    };

    return (
        <div className="w-screen h-screen" ref={myMeeting}></div>
    );
};

export default VideoCall;