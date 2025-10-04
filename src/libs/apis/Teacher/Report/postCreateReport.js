import useApiClient from "../../../useApiClient";
const usePostCreateReport = () => {
  const apiClient = useApiClient();

  /**
   *
   * */
  const postCreateReport = async (title, pdfUrl, studentId, dateFrom = "2025.07.10", dateTo = "2025.07.11") => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("pdf", pdfUrl, `${title}.pdf`);
    formData.append("studentId", studentId);
    formData.append("period", `${dateFrom} ~ ${dateTo}`);

    await apiClient
      .post(`/teacher/report`, formData, { headers: { "Content-Type": "multipart/form-data" } })
      .then()
      .catch((err) => {
        console.error(err);
        return null;
      });
  };

  return { postCreateReport };
};

export default usePostCreateReport;
