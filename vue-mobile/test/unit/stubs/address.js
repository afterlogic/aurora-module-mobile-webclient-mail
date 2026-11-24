export default {
  getFullEmailsFromMailsoAddresses: (addresses) =>
    (addresses?.['@Collection'] ?? []).map(({ DisplayName, Email }) =>
      DisplayName ? `${DisplayName} <${Email}>` : Email
    ),
}
