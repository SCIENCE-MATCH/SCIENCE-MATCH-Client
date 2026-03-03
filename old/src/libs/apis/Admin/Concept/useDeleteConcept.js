import useApiClient from "../../../useApiClient";

const useDeleteConcept = () => {
  const apiClient = useApiClient();

  const deleteConcept = async (id) => {
    await apiClient
      .delete(`/admin/concept/${id}`)
      .then()
      .catch((err) => console.error(err));
  };

  return { deleteConcept };
};

export default useDeleteConcept;
