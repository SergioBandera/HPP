import { useState, useEffect } from "react";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import jsPDF from "jspdf";
import logo from "../../assets/logoHPP.png";
import "jspdf-autotable";
import PropTypes from "prop-types";
import { useAppContext } from "../../context/AppContext";

const InvoiceGenerator = ({ data }) => {
  const [pdfUrl, setPdfUrl] = useState(null);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [logoBase64, setLogoBase64] = useState(null);
  const {
    applicationSettings,
    isApplicationSettingsLoading,
    setError,
  } = useAppContext();
  const iva = applicationSettings?.iva;
  const totalClean = data.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalIVA = iva === undefined ? 0 : (totalClean * iva) / 100;
  const totalInvoice = totalClean + totalIVA;
  const tableData = data.map((item) => [
    item.description,
    item.quantity,
    item.price,
    item.total,
  ]);
  useEffect(() => {
    let isMounted = true;

    const loadLogo = async () => {
      try {
        const response = await fetch(logo);
        if (!response.ok) {
          throw new Error("No se pudo cargar el logo de la factura.");
        }
        const blob = await response.blob();
        const reader = new FileReader();
        reader.onloadend = () => {
          if (isMounted) setLogoBase64(reader.result);
        };
        reader.onerror = () => {
          if (isMounted) {
            setError("No se pudo procesar el logo de la factura.");
          }
        };
        reader.readAsDataURL(blob);
      } catch (error) {
        if (isMounted) {
          setError(error.message || "No se pudo cargar el logo de la factura.");
        }
      }
    };

    loadLogo();
    return () => {
      isMounted = false;
    };
  }, [setError]);

  const createPDFContent = () => {
    const doc = new jsPDF();

    // Título central (más arriba y en el medio)
    doc.setTextColor(0, 0, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.setDrawColor(0, 0, 255);
    doc.setLineWidth(1);

    ["HPP", "Soluciones", "Informáticas"].forEach((text, index) => {
      const y = 10 + index * 9;
      const x = doc.internal.pageSize.width / 2;
      doc.text(text, x, y, { align: "center" });
      doc.line(
        x - doc.getTextWidth(text) / 2,
        y + 1,
        x + doc.getTextWidth(text) / 2,
        y + 1
      );
    });

    // Logo (a la izquierda, alineado con el header central)
    if (logoBase64) {
      doc.addImage(logoBase64, "PNG", 25, 25, 40, 40);
    }

    // Título "Factura" (a la derecha, alineado con el header central, más grande)
    doc.setFont("helvetica", "bolditalic");
    doc.setFontSize(48);
    doc.setTextColor(0);
    doc.text("Factura", doc.internal.pageSize.width - 15, 40, {
      align: "right",
    });

    // Header central (más en el medio y en azul, con menos espacio)
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 255);
    doc.setFont("helvetica", "normal");
    [
      "Jaime Peñuela Pujol",
      "NIF: 46763930P",
      "Av/Miraflores 3",
      "(08905) Hospitalet",
      "Telf: 93.000.00.96",
      "www.hppbcn.com",
    ].forEach((text, index) => {
      doc.text(text, doc.internal.pageSize.width / 2, 40 + index * 5, {
        align: "center",
      });
    });

    // Tabla
    doc.autoTable({
      head: [["Descripción", "Cantidad", "Precio", "Importe"]],
      body: tableData,
      startY: 120,
    });

    // Totales
    doc.setTextColor(0);
    [
      `Total Neto: ${totalClean.toFixed(2)}€`,
      `Total ${iva}% IVA: ${totalIVA.toFixed(2)}€`,
      `Total Factura: ${totalInvoice.toFixed(2)}€`,
      "Forma de Pago: Transferencia bancaria",
    ].forEach((text, index) => {
      doc.text(text, 20, 170 + index * 10);
    });

    return doc;
  };

  const handlePreviePDF = () => {
    const doc = createPDFContent();
    const pdfBlob = doc.output("blob");
    const url = URL.createObjectURL(pdfBlob);
    setPdfUrl(url);
    setDialogVisible(true);
  };

  const handleDownloadPDF = () => {
    const doc = createPDFContent();
    doc.save("factura.pdf");
  };

  if (isApplicationSettingsLoading || !applicationSettings) {
    return <p>Cargando configuración de la aplicación...</p>;
  }

  return (
    <div className="card flex justify-content-center">
      <Button
        label="Vista previa del PDF"
        icon="pi pi-file-pdf"
        onClick={handlePreviePDF}
      />
      <Button
        label="Descargar PDF"
        icon="pi pi-download"
        onClick={handleDownloadPDF}
        className="ml-2"
      />
      <Dialog
        header="Vista previa del PDF"
        visible={dialogVisible}
        style={{ width: "50vw" }}
        onHide={() => setDialogVisible(false)}
      >
        {pdfUrl && (
          <iframe
            src={pdfUrl}
            width="100%"
            height="500px"
            title="Vista previa de la factura"
          />
        )}
      </Dialog>
    </div>
  );
};

InvoiceGenerator.propTypes = {
  data: PropTypes.array,
};
export default InvoiceGenerator;
