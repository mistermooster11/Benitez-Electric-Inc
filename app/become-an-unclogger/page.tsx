import { redirect } from "next/navigation";

// Benitez Electric does not use a careers/hiring page.
// Redirect to contact us.
export default function BecomeAnUncloggerPage() {
  redirect("/contact-us");
}
