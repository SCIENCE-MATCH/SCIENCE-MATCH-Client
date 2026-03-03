import useApiClient from "../../../../useApiClient";

const usePostAddMock = () => {
  const apiClient = useApiClient();

  const postAddMock = async (year, month, subject, subjectNum, publisher = "기본") => {
    await apiClient
      .post(`/admin/csat/add`, {
        year: year,
        month: month,
        subject: subject,
        subjectNum: subjectNum,
        publisher: publisher,
      })
      .then()
      .catch((err) => {
        console.error(err);
      });
  };

  return { postAddMock };
};

export default usePostAddMock;
