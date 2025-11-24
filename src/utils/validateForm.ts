export function validateForm(name: string, price: number): [string, string] | undefined {
  if (name.length < 2) {
    return [
      'name',
      'Название должно быть не менее 2 символов!'
    ]
  }
  if (price <= 0) { 
    return [
      'price',
      'Цена должна быть больше нуля!'
    ]
  }  
}
