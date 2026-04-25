import SimpleReferenceList from "./SimpleReferenceList";
import { RoleApi } from "../../Api/ReferenceApi";

export default function RoleList() {
    return (
        <SimpleReferenceList
            title="Rollar"
            description="Tizimdagi foydalanuvchi rollari"
            queryKey="ref-roles"
            api={RoleApi}
        />
    );
}
