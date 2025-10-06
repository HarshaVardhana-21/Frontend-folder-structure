import "./App.css"

function App() {
  const deploy = new Date()
  console.log(deploy);
  return (
    <>
      <div>
        <h1>MODE: {import.meta.env.APP_ENV_MODE}</h1>
        <h3>Running on: {import.meta.env.APP_ENV_PORT}</h3>
        {/* <h3>Deployed on: ${deploy}</h3> */}
      </div>
    </>
  )
}

export default App
