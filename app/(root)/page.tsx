import HeaderBox from '@/components/headerbox'
import { RightSideBar } from '@/components/RightSideBar'
import TotalBalanceBox from '@/components/TotalBalanceBox'
import React from 'react'

const Home = () => {
  const loggedIn ={firstName : "Hussien" ,lastName:"Hasan" , email:"hussien@armiti.ae"}
  return (
    <section className='home'>
      <div className='home-content'>
        <header>
          <HeaderBox 
          type = "greeting"
          title="Welcome"
          user={loggedIn?.firstName || 'Guest'}
          subtext = 'Access and manage your account and transaction  '
          />
          <TotalBalanceBox 
          accounts={[]}
          totalBanks={1}
          totalCurrentBalance={1250.25}

      
          />
        
 
        </header>
        recent tranaction
      </div>
      <RightSideBar
          user={loggedIn}
          transaction = {{}}
          banks={[{currentBalance:123.50}, {currentBalance:500}]}
          />

     
      
      


    </section>
    
  )
}

export default Home