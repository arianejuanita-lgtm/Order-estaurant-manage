import keycloak from './keycloak'

export async function appelApi(url: string): Promise<Response> {
  await keycloak.updateToken(30)
  return fetch(url, { headers: { Authorization: `Bearer ${keycloak.token}` } })
}