import { useState } from 'react'
import './App.css'

const logoSrc = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAHCAyADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5QxRRmigA70ppKWgBKUUlLQAlLSUuaAAUucUg60N0oACaBSClJoAU9KSk60UAFFFHvQAUd6DRQAvaik7UUALRQKKAFFJRRQAGikooAWikoFAC0lKaSgAoo59KKADvS0lL0oAKKBSGgBaBQMd6UUAHakpTSUAHaiikzQA7NIaKKACigUtACUUUUAFFBIpKAFpc0maSgBwNLnim0CgBaDSUc0AFANIaKAFNApKWgBTSCiigBeKSiigAoooFABS9qSgUAFFBooAKPxo+lJQAtFFJigBaKKKACiiigAopKWgApc0naigAo+lJS0AJzQaWigBBSmkooAUUtIKWgBKKKKAFpKKKACiijpQAo4oPXigmkNAC5pabS0AMApaTNLQAUUZoFABQaU0lAAKKKKAFFBpKWgBKWjFFACUUGgUABoxSmkzQAlLSZxR3oAWlPFIOKXrQAlLQBRQAlFFLQAlFFFAC0UgpSaAA0YpDSg0AFJQTRQAtJ1opaAEpaQCloAKBRRQAZ4pDRRigAxRS0hoAKKXFBoASlpKWgBKXFJSg0AIaUdKSigBaSlpM0ALSUGigBaDRQTmgBKXFJmlzQAUdKTJNLQAA0ZpKOaAFopKKAFNGaTHeigBaKBRQAGg0UlACig0lFABRRRQAUClpKAFNIKKKAClFHagUAFFBpKAFopKWgAooFFABijFGaOtACUopMUtABRikpc0AFJS0UAJ0paSigApaSigA5paBRQAmKDQKWgBtKKDRmgBcUlLmkoAUUUlLQAYozRmigAzQTQRSUAHWilxQaAEzRmgAUUAGKKM0UAFFFFABzS0lGaAFpO9FKBQAlGKWigBKKWigBKKKWgBMUUo5oNACUtJRigBaSilAoAKMUUUAIaXFFFABSUtFABSUUooATpRTjSGgBKWgUUAJQKWkoAMUYpaKAE70tGaOtACUYpaKAG0tLikoAKKKWgBKUGjFAoAMUlLSGgAzRRS0AA/GiiigBKWjFFABSUpFJQAuKMUCigApKWk6UALiijNFABiiiigApKWjFABSUtFAB2o7UUYoASloooAKKKKACkpfwooASgUtFACUUtFACUtJRQAtApKWgBKWkooADRRRQACl4pBRQAuaKTvRQAuKDQKOtABnNFJS0ABNJQKWgA7UlLSUAApQKKDQAYoopKAHAUhApKWgAooooAKQUtJQAppKXiigBBRRRQAdKWkooAKKKWgAopKKAFpKUUhoAWikpRQAUUUUAFBopDQAZozRRQAtFJS0AApKKKACjNFFABS0CigApKWjFACZNGaU4zRQAlOpuaUGgANJS0UAHaikNKKACjNIaKAClxSfWjNAC0ZpKKADNLQMUGgApTjFIOlBoAM0lLSUAFLSUtABRSZpaACjNFFABRQMUUAFFJRQAUtFFAAKKTNLQAlLRSUALR2opTQAcYpDSUUALSZo70UAFAopaAEoFL2pO9ABRS0negAFFAo60AFKOlJS0AH1pKWigAFBoooAB9KKUU00ALSUtFACGijBooAKWkpRQAUlOpKADn3oFFFABRRQaAEoNFFABzRRSigBKKWkoAWikpaACiikPWgAopaT86ACiiloASlpKKAClooFABxRSUUAL9aSiigBaKKDQAUppBR3oAKKKKAEpwpveloADRRRQAUUUlAC0ZpBS0AGaKMUUAFHeik70ALRRRQAuaSgUUAFFFJ3oAKBRiigBT0pKOc0UAFFFLQAUUUmaAFI4pM0vFFACGgGig0AHegUUoxQAUUGlHFACUUCkOKAFFIcUUUAFFGKMUAGKO1FKTQAUfgaSgmgApRQKXpQAUGiigBKXNFFAAaTFKaQ0AFLSUCgANFBooAKKKKAA0UUUABooPSjIoAKOtFFABRQSBSUALRSd6KAFooooAKQ0uMUHmgBKKKUD6UAJRS0YoAKKKKAExRg5pelB5oAM0lLikoAKWkooAWkope1ACUUopKAFooFBoAKSijvQAUUUooAMUUUc0AFKOaSigANFFFAB2ooo7UAFFA60UAFFFFACUtFFABmkpTSUALRikpaACg0UlABS0lLigApBSmkoAU9KSloFACc0UuaOtACUtApKAFpMc0tX/AA9pzatrVrp4YqJnwzD+FRyT+QNAFOCCaZisMMkpHUIhYj8qa6ujlHVkYdVYEEfhXV6v4suLKd9O8O7NPsLdiimNAXkI4LEn1rY8OFtR1qB/EV6LnVlhZ7S1MYxDgZ3PgY39wp6dTQB57PE8MhikG11+8D1B9D70yrmlWU+qavBYI2JriXazN2PVif1NawXwkb42BTUEjDFPt5lB56bjHj7uffOKAOdoFaVtot7dJNNbeS9vFIY/PeVY0cjn5dxGeOce9Sw+HNXlt0mS2TLx+akRlUSun94JncR+FAGQTRWxNpO/TNGks45pbu/aVSgOclXwMDtxWZcwvbXMlvIULxsVbY4YZHoRwaAIqKPpRigAoFFLmgApKCaKAA0UUZoAKUCkFKPyoABS8YopKAAUZoooAKM0lLQAUh5ozQKADNKTRigigAzRSUCgBaBRR+NABxSUtFABRiijNABRRSGgANAoooAXrRSUmaAHdBSZozmgCgBc0UhpRQAUflQfrRigBKXNFFACCloozQAGijNFABmg9aSigBaTtQaKAFpDR2pKAFFFFGaAFopKKAA0dqXHFFACd6WkFLQAlKKKBQAfWg80Gm0AOH60n1oFFABmnZpMUhoAXNFJ1paACig0goAWjNFJQAUGlo60AJRSmm96AHUUgpaACiigUAFFFJQApopMUp470AJS0lKBQAUUUtACYra8DXDW3i3TpFXcDLsb2Uggn8Bz+FYtPSVkR1T5d4wxHUj0+n86ANS7sriPVLqfRop7y1jmYQ3McLEDJzwcdR0z+NbXhOwn0PzfE2sI9vHDGwt45OHmkYYHB5/Oue03W9X01DHYajcW6HnYr/L+R4qDUdQvtRlEt/dzXLjoZGzj6DoKAJdC1F9N1u21Ip5hil3uv94HO4fkTXQaZPpumX8l1Z+J3hsJJBK9skDee4HIQ5G3vjOa5AUtAG9rOq2+o6FMhIW5m1WS6MW0/KjJgc9PatMaho83iO18SvqfleSsbPaeUxl3ouNqnG3acdc9644GloA6u18Q2UNrp0cgyri6juxGpEkKyvkFG9cenXGK5e7jihupIoJ1uIlbCSqCA47HB5H0qOmlqAHUpoooAYetKKKKAEooooAKKKKAAdaeKKKAEpKKKAENLRRQAnalPSiigBBS96KKAFooooAbRRRQAUo6UUUAFHpRRQAGgUUUAHekoooABS0UUAJSd6KKAFpR1FFFAAaBRRQAUtFFADTS9xRRQAdqSiigAo/ioooAKBRRQAGiiigBT0pD96iigAooooAKKKKAF7UUUUAJ3pf8aKKAAdaUdaKKAA02iigBe1IKKKAH9vwppoooABSt1oooAQ0UUUAFH+NFFAC0UUUAIaSiigBRS0UUAFFFFACCloooAQUtFFADad2oooASiiigA7fjQelFFACig0UUAJQaKKAAU6iigBD0qOiigD//2Q=="

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Email and password required')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setError('Demo only - no backend yet')
    }, 800)
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <img src={logoSrc} alt="Despatch That" className="logo" />
        <p className="subtitle">Sign in to continue</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              autoComplete="email"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </div>
          {error && <div className="error">{error}</div>}
          <button type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Log in'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
