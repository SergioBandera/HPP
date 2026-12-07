import InvoiceGenerator from "../../utils/PDFGenerator/InvoiceGenerator";
import VerifactuTestForm from "../../components/verifactu-test-form/VerifactuTestForm";

const Start = () => {
  const data = [
    { description: "RAM", quantity: 2, price: 50, total: 75.2 },
    { description: "CAM", quantity: 1, price: 30, total: 50.1 },
    { description: "PC", quantity: 1, price: 900, total: 1200.3 },
  ];

  return (
    <div>
      <h1>Generador de PDFs</h1>
      <VerifactuTestForm />
      <InvoiceGenerator data={data} />
    </div>
  );
};

export default Start;
