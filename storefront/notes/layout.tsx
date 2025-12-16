import { retrieveCustomer } from "@lib/data/customer"
import { redirect } from "next/navigation"

export default async function AccountPageLayout({
  children,
}: {
  children?: React.ReactNode
}) {
  const customer = await retrieveCustomer().catch(() => null)

  console.log(customer)
  // if (customer) {
  //   return redirect("/account")
  // }

  return <>{children}</>
}
