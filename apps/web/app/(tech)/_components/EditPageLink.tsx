import EditOutlined from "@mui/icons-material/EditOutlined";
import IconButton from "@mui/material/IconButton";

/** `EditPageLink` UI 컴포넌트를 렌더링함 */
export function EditPageLink({
  label,
  href,
}: {
  readonly label: string;
  readonly href: string;
}) {
  return (
    <IconButton
      aria-label={label}
      className="-my-2 size-11"
      href={href}
      rel="noreferrer"
      target="_blank"
      title={label}
    >
      <EditOutlined className="size-4" />
    </IconButton>
  );
}
