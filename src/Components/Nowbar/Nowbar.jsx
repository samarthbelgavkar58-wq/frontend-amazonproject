import React from 'react'
import "./nowbar.css"
const Nowbar = () => {
  return (
    <div>
    

  <div class="container">
    <div class="nav-icons">
      <div class="nav-item pay">
        <img src="https://www.iconpacks.net/icons/free-icons-6/free-amazon-pay-circle-round-logo-icon-19775-thumb.png" alt="Pay" />
        <span>Pay</span>
      </div>
      <div class="nav-item bazaar">
        <img src="https://m.media-amazon.com/images/I/61tjmYj6hrL._SR850,419_AC_FMpng_.png" alt="Bazaar" />
        <span>Bazaar</span>
      </div>
      <div class="nav-item mxplayer">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMV0IUqkOoiONIju7NSrY-ay6HH0Ry2nYs0Q&s" alt="MX Player" />
        <span>MX Player</span>
      </div>
      <div class="nav-item pharmacy">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTibkM_dLnnYG9dMHU2lr4TQN3IVOzCAfYjhQ&s" alt="Pharmacy" />
        <span>Pharmacy</span>
      </div>
    </div>

    <div class="search-bar">
      
      <input type="text" placeholder="Gamming Laptops" />
      <div class="search-icons">
       
      </div>
    </div>

    <div class="delivery-join">
      <div class="location">Deliver to 587312 ▼</div>
      <button class="join-prime">Join Prime</button>
    </div>
  </div>

    </div>
  )
}

export default Nowbar
