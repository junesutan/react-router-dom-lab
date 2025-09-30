import React, { useState } from "react";

const MailboxForm = () => {
  const [boxWords, setBoxWords] = useState("");
  const [boxSize, setBoxSize] = useState("Small");

  function handleSubmit(e) {
    e.preventDefault();
    console.log(boxWords, boxSize);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Enter a BoxHolder</label>
      <input
        value={boxWords}
        onChange={(e) => {
          setBoxWords(e.target.value);
        }}
        placeholder="Boxholder name"
      ></input>
      <label>Set a Box Size:</label>
      <select
        value={boxSize}
        onChange={(e) => {
          setBoxSize(e.target.value);
        }}
      >
        <option>Small</option>
        <option>Medium</option>
        <option>Large</option>
      </select>
      <button type="submit">Submit</button>
    </form>
  );
};

export default MailboxForm;

//   const [boxOwner, setBoxOwner] = useState("");
//   const [boxSize, setBoxSize] = useState("Small");
//   const navigate = useNavigate();

//   function handleSubmit(e) {
//     e.preventDefault();
//     addBox({ boxOwner, boxSize });
//     navigate("/mailboxes");
//   }

//   return (
//     <form onSubmit={handleSubmit}>
//       <label>
//         Enter a Boxholder:
//         <input value={boxOwner} onChange={(e) => setBoxOwner(e.target.value)} />
//       </label>
//       <label>
//         Select a Box Size:
//         <select value={boxSize} onChange={(e) => setBoxSize(e.target.value)}>
//           <option>Small</option>
//           <option>Medium</option>
//           <option>Large</option>
//         </select>
//       </label>
//       <button type="submit">Submit</button>
//     </form>
