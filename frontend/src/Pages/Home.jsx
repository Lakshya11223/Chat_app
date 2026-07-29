import React from 'react';
import {useChatstore} from "../Store/useChatstore"
import { UsersRound } from 'lucide-react';
import Sidebar from "../Components/Sidebar.jsx"
import NoChatSelected from "../Components/NoChatSelected.jsx"
import SelectedChat from "../Components/SelectedChat.jsx"

export function Home() {

  const {selecteduser,setSelecteduser} = useChatstore();

  return (
    <div className='h-full bg-base-100'>
      <div className='rounded '>
        <div className='flex'>
          <Sidebar/>
        {!selecteduser?<NoChatSelected/>:<SelectedChat/>}
        </div>
      </div>

    </div>
  );
}