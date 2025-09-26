import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {          //süslü parantez jsx
  let a = 15;             //js kısmı, tanımlamalar yapılır.     
  const firstName = "Furkan";

  let vize1 = 80;
  let vize2 = 60;

  let sonuc = false;

  let isimler = [
    "Enes",
    "Furkan",
    "Kübra",
    "Sevinç"
  ]

  return (               //html kısmı js kısmı burada kullanılır.
    <div>
      {(vize1 + vize2) / 2 >= 50 ? <p>Dersten Geçtin</p> : <p>Kaldın </p>
      }

      {
        isimler.map((isim, index) => (
          <div style={{
            backgroundColor: 'orange',
            border: '1px solid black'
          }} key={index}>{isim}</div>
        ))
      }



    </div>
  )
}

export default App
