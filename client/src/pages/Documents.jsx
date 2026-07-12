import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import AddDocumentModal from "../components/AddDocumentModal";
import api from "../services/api";
import { toast } from "react-toastify";

function Documents() {

  const [documents, setDocuments] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const res = await api.get("/documents");
      setDocuments(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteDocument = async (id) => {

    if (!window.confirm("Delete this document?")) return;

    try {

      await api.delete(`/documents/${id}`);

      toast.success("Document Deleted Successfully");

      fetchDocuments();

    } catch (err) {

      toast.error("Unable to Delete Document");

    }

  };

  return (

    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <div>

          <h1 className="text-3xl font-bold">
            Vehicle Documents
          </h1>

          <p className="text-gray-500">
            Upload and Manage Vehicle Documents
          </p>

        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg"
        >
          + Upload Document
        </button>

      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>

              <th className="p-4 text-left">Vehicle</th>

              <th className="p-4 text-left">Document</th>

              <th className="p-4 text-left">Uploaded</th>

              <th className="p-4 text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {documents.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="text-center py-8"
                >
                  No Documents Found
                </td>

              </tr>

            ) : (

              documents.map((doc) => (

                <tr
                  key={doc.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    {doc.registration_number}
                  </td>

                  <td className="p-4">
                    {doc.document_type}
                  </td>

                  <td className="p-4">
                    {doc.uploaded_at?.substring(0,10)}
                  </td>

                  <td className="p-4 text-center space-x-2">

                    <a
                      href={`http://localhost:5000/uploads/${doc.file_name}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-green-600 text-white px-3 py-2 rounded"
                    >
                      View
                    </a>

                    <a
                      href={`http://localhost:5000/uploads/${doc.file_name}`}
                      download
                      className="bg-blue-600 text-white px-3 py-2 rounded"
                    >
                      Download
                    </a>

                    <button
                      onClick={() => deleteDocument(doc.id)}
                      className="bg-red-600 text-white px-3 py-2 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <AddDocumentModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={fetchDocuments}
      />

    </MainLayout>

  );

}

export default Documents;