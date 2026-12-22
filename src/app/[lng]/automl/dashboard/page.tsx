import { SkeletonGroup } from "../_components/skeleton";
import Center from "../_containers/center";

/** Dashboard page. It shows only a placeholder. */
export default function AllDataSourcePage() {
  return (
    <Center>
      <SkeletonGroup />
    </Center>
  );
}
