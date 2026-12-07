type DeliveryMethod = "pickup" | "courier"

interface Order {
  name: string
  unitPrice: number
  quantity: number
  deliveryMethod: DeliveryMethod
  urgent: boolean
}
