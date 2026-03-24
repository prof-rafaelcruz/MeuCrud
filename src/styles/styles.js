import { StyleSheet, Platform } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f9f9f9',
        ...(Platform.OS === 'web' && { overflow: 'auto' }),
    },

    title: {
        fontSize: 22,
        textAlign: 'center',
        marginBottom: 20
    },

    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 16,
        backgroundColor: '#fff',
      },

      buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
      },

      button: {
        flex: 1,
        backgroundColor: '#007BFF',
        paddingVertical: 12,
        borderRadius: 8,
        marginHorizontal: 8,
        alignItems: 'center',
      },

      cancelButton: {
        flex: 1,
        backgroundColor: '#ccc', 
        paddingVertical: 12,
        borderRadius: 8,
        marginHorizontal: 8,
        alignItems: 'center',
      },

      buttonText: {
        color: '#fff',
        fontWeight: 'bold',
      },

      listContainer: {
        paddingBottom: 16,
      },

      listItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#fff',
        borderRadius: 8,
        marginBottom: 8,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        ...(Platform.OS === 'web' && { boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)' }), // Sombra na web
      },

      listText: {
        fontSize: 16,
        color: '#333',
        fontWeight: 'bold',
      },

      listSubText: {
        fontSize: 14,
        color: '#666',
      },

      iconRow: {
        flexDirection: 'row',
        alignItems: 'center',
      },

      icon: {
        marginHorizontal: 8,
      },

      floatingButton: {
        position: 'absolute',
        bottom: 16,
        right: 16,
        backgroundColor: '#007BFF',
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        ...(Platform.OS === 'web' && {
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.2)', // Sombra para o botão na web
          }),
      },
});