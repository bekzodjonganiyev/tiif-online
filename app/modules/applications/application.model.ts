declare global {
  interface IModal {
    application: number
  }
}

export interface IApplication {
  id: number
  full_name: string
  photo_participant: { url: string; id: number }
  category: string
  country: string
  organization: string
  status: string
  registration_date: string
}

// export class ApplicationsDTO {
//   id!: number
//   title: string = ""
//   date: string = ""
//   status: boolean = false

//   constructor(data?: IApplications) {
//     if (data) {
//       this.id = data.id
//       this.title = data.title
//       this.date = data.date
//       this.status = data.status
//     }
//   }
// }

export class ApplicationParamsDto {
  title: string = ""
}
