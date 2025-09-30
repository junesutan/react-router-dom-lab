import MailboxForm from "./components/MailboxForm/MailboxForm";
import NavBar from "./components/NavBar/NavBar";

const App = () => {
  return (
    <div>
      <NavBar />
      <h1>New Mailbox</h1>
      <MailboxForm />
    </div>
  );
};

export default App;
