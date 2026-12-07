import { useState } from "react";
import {
  getVerifactuInvoice,
  postVerifactuInvoice,
} from "../../utils/apiUtils";
import "./verifactu-test-form.css";

const today = () => {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

const createInvoiceNumber = () => `PRUEBA-${Date.now()}`;

const VerifactuTestForm = () => {
  const [invoiceNumber, setInvoiceNumber] = useState(createInvoiceNumber);
  const [issueDate, setIssueDate] = useState(today);
  const [customerName, setCustomerName] = useState("");
  const [customerNif, setCustomerNif] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [description, setDescription] = useState("Venta de prueba");
  const [lineDescription, setLineDescription] = useState("Artículo de prueba");
  const [quantity, setQuantity] = useState("1");
  const [unitPrice, setUnitPrice] = useState("10.00");
  const [vatRate, setVatRate] = useState("21");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [persisted, setPersisted] = useState(false);

  const submitInvoice = async (event) => {
    event.preventDefault();
    setError("");
    setResult(null);
    setPersisted(false);

    if (
      !window.confirm(
        "Se enviará una factura de prueba a AEAT y quedará guardada en la base de datos. ¿Continuar?",
      )
    ) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await postVerifactuInvoice({
        invoiceType: "F1",
        number: invoiceNumber.trim(),
        issueDate,
        description: description.trim(),
        customer: {
          name: customerName.trim(),
          nif: customerNif.trim().toUpperCase(),
          address: customerAddress.trim(),
        },
        lines: [
          {
            description: lineDescription.trim(),
            quantity: Number(quantity),
            unitPrice: Number(unitPrice),
            vatRate: Number(vatRate),
          },
        ],
      });

      setResult(response);
      const invoiceId = response.body?.id;
      const rows = response.body?.aeat?.rows;
      const cleanlyAccepted =
        response.httpStatus === 201 &&
        response.body?.submission?.status === "accepted" &&
        Array.isArray(rows) &&
        rows.length > 0 &&
        rows.every((row) => row.state === "Correcto");

      if (cleanlyAccepted && invoiceId) {
        const savedInvoice = await getVerifactuInvoice(invoiceId);
        setPersisted(savedInvoice.httpStatus === 200 && savedInvoice.body?.ok);
      }

      if (!response.httpOk && !response.body?.msg && !response.body?.aeat) {
        setError(`Error HTTP ${response.httpStatus} al enviar la factura.`);
      }
    } catch (requestError) {
      setError(
        requestError.message ||
          "No se pudo completar la petición al backend local.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const responseBody = result?.body;
  const aeatRows = responseBody?.aeat?.rows || [];
  const isCleanlyAccepted =
    result?.httpStatus === 201 &&
    responseBody?.submission?.status === "accepted" &&
    aeatRows.length > 0 &&
    aeatRows.every((row) => row.state === "Correcto");

  return (
    <section className="verifactu-test" aria-labelledby="verifactu-test-title">
      <h2 id="verifactu-test-title">Prueba VeriFactu (solo entorno AEAT de pruebas)</h2>
      <p>
        La factura solo se envía al pulsar el botón y confirmar. Usa un número
        único y datos válidos de prueba. Un rechazo bloquea nuevas emisiones
        hasta resolverlo.
      </p>

      <form className="verifactu-test__form" onSubmit={submitInvoice}>
        <label>
          Número de factura
          <input
            required
            maxLength={60}
            value={invoiceNumber}
            onChange={(event) => setInvoiceNumber(event.target.value)}
          />
        </label>
        <label>
          Fecha de expedición
          <input
            required
            type="date"
            value={issueDate}
            onChange={(event) => setIssueDate(event.target.value)}
          />
        </label>
        <label>
          Nombre o razón social del cliente
          <input
            required
            maxLength={120}
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
          />
        </label>
        <label>
          NIF del cliente
          <input
            required
            maxLength={9}
            minLength={9}
            value={customerNif}
            onChange={(event) => setCustomerNif(event.target.value)}
          />
        </label>
        <label>
          Dirección del cliente
          <input
            required
            maxLength={250}
            value={customerAddress}
            onChange={(event) => setCustomerAddress(event.target.value)}
          />
        </label>
        <label>
          Descripción de la operación
          <input
            required
            maxLength={500}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>
        <label>
          Concepto
          <input
            required
            maxLength={250}
            value={lineDescription}
            onChange={(event) => setLineDescription(event.target.value)}
          />
        </label>
        <label>
          Cantidad
          <input
            required
            type="number"
            min="0.001"
            step="0.001"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
        </label>
        <label>
          Precio unitario antes de IVA
          <input
            required
            type="number"
            min="0"
            step="0.01"
            value={unitPrice}
            onChange={(event) => setUnitPrice(event.target.value)}
          />
        </label>
        <label>
          Tipo de IVA (%)
          <input
            required
            type="number"
            min="0.01"
            max="100"
            step="0.01"
            value={vatRate}
            onChange={(event) => setVatRate(event.target.value)}
          />
        </label>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Enviando a AEAT..." : "Enviar factura de prueba"}
        </button>
      </form>

      {error && (
        <p className="verifactu-test__error" role="alert">
          {error}
        </p>
      )}

      {responseBody && (
        <div className="verifactu-test__result" aria-live="polite">
          <h3>
            {isCleanlyAccepted
              ? "AEAT ha aceptado el registro"
              : "Resultado del envío"}
          </h3>
          <p>HTTP: {result.httpStatus}</p>
          <p>Estado VeriFactu: {responseBody.submission?.status || "no disponible"}</p>
          {responseBody.msg && <p>{responseBody.msg}</p>}
          {responseBody.invoiceId && <p>ID de factura: {responseBody.invoiceId}</p>}
          {responseBody.id && <p>ID de factura: {responseBody.id}</p>}
          {responseBody.aeat?.csv && <p>CSV AEAT: {responseBody.aeat.csv}</p>}
          {aeatRows.length > 0 && (
            <ul>
              {aeatRows.map((row, index) => (
                <li key={`${row.state}-${row.errorCode || "none"}-${index}`}>
                  {row.state}
                  {row.errorCode ? ` (${row.errorCode})` : ""}
                  {row.errorDescription ? `: ${row.errorDescription}` : ""}
                </li>
              ))}
            </ul>
          )}
          {responseBody.id && (
            <p>
              <a href={`/api/verifactu/${responseBody.id}`} target="_blank" rel="noreferrer">
                Consultar factura guardada
              </a>
              {" · "}
              <a href={`/api/verifactu/${responseBody.id}/pdf`} target="_blank" rel="noreferrer">
                Descargar PDF con QR
              </a>
            </p>
          )}
          {isCleanlyAccepted && (
            <p>
              {persisted
                ? "Persistencia verificada consultando de nuevo la API."
                : "AEAT aceptó el registro, pero no se pudo verificar la consulta posterior."}
            </p>
          )}
          {responseBody.qrUrl && (
            <p>
              <a href={responseBody.qrUrl} target="_blank" rel="noreferrer">
                Abrir verificación QR de pruebas
              </a>
            </p>
          )}
          {responseBody.aeat?.status === "accepted_with_errors" && (
            <p className="verifactu-test__warning">
              Aceptada con errores: no cuenta como aceptación limpia.
            </p>
          )}
        </div>
      )}
    </section>
  );
};

export default VerifactuTestForm;
