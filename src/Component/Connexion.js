import React, { Component } from 'react';

class Connexion extends Component {
    render() {
        return (
            <div className='connexionBox'>
                <form className='connexion'>
                   <input type='text' placeholder='pseudo' required/>

                    <button type ='submit'>go </button>

                </form>
                
            </div>
        );
    }
}

export default Connexion;