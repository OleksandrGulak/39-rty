import Card from './components/Card'
import LoginForm from './components/LoginForm'

const App = () => {
  return (
    <div className="container">
      <h1 className="text-center my-5">Inputs App</h1>

      <Card
        title="Інформаційний блок"
        subtitle="Це окремий компонент Card"
        isHighlighted={true}
      />

      <LoginForm />
    </div>
  )
}

export default App