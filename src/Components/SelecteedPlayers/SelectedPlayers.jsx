import React from 'react';
import SlectedCard from '../SlectedCard/SlectedCard';

const SelectedPlayers = ({purchasedPlayers,removePlayer}) => {
 
    return (
        <div className='max-w-[1200px] mx-auto'>
         { 
            purchasedPlayers.map(player=><SlectedCard removePlayer={removePlayer} player={player}></SlectedCard>)
          }
        </div>
    );
};

export default SelectedPlayers;