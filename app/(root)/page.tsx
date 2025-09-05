import HeaderBox from '@/components/headerbox'
import TotalBalanceBox from '@/components/TotalBalanceBox'
import React from 'react'

const Home = () => {
  const loggedIn ={firstName : "Hussien"}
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
      </div>
    </section>
    
  )
}

export default Home